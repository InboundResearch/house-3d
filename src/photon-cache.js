import { DataTexture, DataUtils, HalfFloatType, RedIntegerFormat, RGBAFormat, UnsignedIntType } from 'three';
import { CONDITIONAL_PHOTON_RECORD_BYTES, MAX_PHOTON_CELLS, MAX_PHOTON_SURFACES, PHOTON_RECORD_BYTES,
  PHOTON_SURFACE_BITS, STACK_PHOTON_RECORD_BYTES, photonHash } from './photon-grid.js';

export class PhotonCache {
  constructor(layout, buffer) {
    this.layout = layout;
    const volume = layout.size.reduce((total, side) => total * side, 1);
    const deposits = layout.counts.reduce((sum, count) => sum + count, 0);
    this.recordSize = layout.recordSize;
    this.hasSkylight = Boolean(layout.hasSkylight);
    this.skyDoorMask = null;
    if (layout.surfaceBits !== PHOTON_SURFACE_BITS
        || ![PHOTON_RECORD_BYTES, CONDITIONAL_PHOTON_RECORD_BYTES, STACK_PHOTON_RECORD_BYTES].includes(this.recordSize)
        || deposits * this.recordSize !== buffer.byteLength || volume > MAX_PHOTON_CELLS || !volume) {
      throw new Error('Photon cache does not match the floor layout.');
    }
    this.deposits = new DataView(buffer);
    const occupied = new Set();
    for (let offset = 0; offset < buffer.byteLength; offset += this.recordSize) {
      const key = this.deposits.getUint32(offset, true);
      if ((key >>> PHOTON_SURFACE_BITS) >= volume * 6 || !(key & MAX_PHOTON_SURFACES)) {
        throw new Error('Invalid photon receiving surface.');
      }
      occupied.add(key);
    }

    const slots = 2 ** Math.ceil(Math.log2(Math.max(1, occupied.size * 2)));
    const width = Math.min(slots, 1024), height = slots / width;
    this.mask = slots - 1;
    this.maxProbes = 1;
    this.keys = new Uint32Array(slots);
    for (const key of occupied) {
      let slot = photonHash(key) & this.mask;
      let probes = 1;
      while (this.keys[slot]) {
        slot = (slot + 1) & this.mask;
        probes++;
      }
      this.keys[slot] = key;
      this.maxProbes = Math.max(this.maxProbes, probes);
    }
    this.recordSlots = new Uint32Array(deposits);
    this.flux = new Float32Array(deposits * 3);
    for (let i = 0; i < deposits; i++) {
      const offset = i * this.recordSize;
      this.recordSlots[i] = this.findSlot(this.deposits.getUint32(offset, true));
      for (let channel = 0; channel < 3; channel++) {
        this.flux[3 * i + channel] = DataUtils.fromHalfFloat(this.deposits.getUint16(offset + 4 + 2 * channel, true));
      }
    }
    this.keyTexture = new DataTexture(this.keys, width, height, RedIntegerFormat, UnsignedIntType);
    this.keyTexture.needsUpdate = true;
    this.merged = new Float32Array(slots * 4);
    this.pixels = new Uint16Array(this.merged.length);
    this.texture = new DataTexture(this.pixels, width, height, RGBAFormat, HalfFloatType);
  }

  findSlot(key) {
    let slot = photonHash(key) & this.mask;
    for (let probe = 0; probe < this.maxProbes; probe++) {
      const stored = this.keys[slot];
      if (stored === key) return slot;
      if (!stored) break;
      slot = (slot + 1) & this.mask;
    }
    return -1;
  }

  update(lights, doorMask = 0) {
    // Sun and cloud changes only change the sky multiplier. The cached
    // sky deposits need a new merge when the effective door pose changes.
    this.merged.fill(0);
    const skyMaskChanged = this.hasSkylight && doorMask !== this.skyDoorMask;
    if (skyMaskChanged) this.skyDoorMask = doorMask;
    let start = 0;
    this.layout.counts.forEach((count, emitter) => {
      const isSky = this.hasSkylight && emitter === this.layout.counts.length - 1;
      const { color, power } = isSky ? { color: { r: 0, g: 0, b: 0 }, power: Number(skyMaskChanged) } : lights[emitter];
      const end = start + count;
      if (power > 0) {
        const red = color.r * power, green = color.g * power, blue = color.b * power;
        for (let record = start; record < end; record++) {
          const offset = record * this.recordSize;
          if (this.recordSize === STACK_PHOTON_RECORD_BYTES) {
            const required = this.deposits.getUint32(offset + PHOTON_RECORD_BYTES, true);
            const opened = this.deposits.getUint32(offset + PHOTON_RECORD_BYTES + 4, true);
            if ((doorMask & required) !== opened) continue;
          } else if (this.recordSize === CONDITIONAL_PHOTON_RECORD_BYTES) {
            const condition = this.deposits.getUint32(offset + PHOTON_RECORD_BYTES, true);
            if ((doorMask & (condition & 0xffff)) !== (condition >>> 16)) continue;
          }
          const index = this.recordSlots[record] * 4;
          if (isSky) {
            this.merged[index + 3] += this.flux[record * 3];
            continue;
          }
          this.merged[index] += this.flux[record * 3] * red;
          this.merged[index + 1] += this.flux[record * 3 + 1] * green;
          this.merged[index + 2] += this.flux[record * 3 + 2] * blue;
        }
      }
      start = end;
    });
    for (let i = 0; i < this.merged.length; i++) {
      if (i % 4 !== 3 || skyMaskChanged) this.pixels[i] = DataUtils.toHalfFloat(this.merged[i]);
    }
    this.texture.needsUpdate = true;
  }

  dispose() {
    this.keyTexture.dispose();
    this.texture.dispose();
  }
}

export const MAX_LIGHTING_SAMPLES = 2 ** 16;
export const EDGE_SAMPLES = 8;
export const PREVIEW_BLEND_SAMPLES = 3;

export const TILE_SIZE = 16;
export const CAMERA_PATCH_SIZE = 32;
export const RETAINED_TILE_COVERAGE = 253;
export const BACKGROUND_TILE_COVERAGE = 254;
export const RETIRED_TILE_COVERAGE = 255;
export const PEAK_NOISE_WEIGHT = 0.2;
const QUIET_NOISE = 2; // Probe values are 8-bit display levels.
export const UNMEASURED_NOISE = 256;
export const INFLUENCE_PRIORITY_BASE = UNMEASURED_NOISE + 1;
const convergenceCheckpoints = new Set([
  16, 24, 32, 48, 64, 96, 128, 192, 256, 384, 512, 768, 1024, 1536, 2048, 3072,
  4096, 6144, 8192, 12288, 16384, 24576, 32768, 49152,
]);

export function shouldCheckConvergence(sampleCount) {
  return convergenceCheckpoints.has(sampleCount);
}

function shuffle(order, length) {
  for (let i = length - 1; i > 0; i--) {
    const next = Math.floor(Math.random() * (i + 1));
    const tile = order[i];
    order[i] = order[next];
    order[next] = tile;
  }
}

export class TileQueue {
  constructor(width, height, prioritizeNoise = true) {
    this.prioritizeNoise = prioritizeNoise;
    this.columns = Math.ceil(width / TILE_SIZE);
    this.rows = Math.ceil(height / TILE_SIZE);
    const length = this.columns * this.rows;
    // Jobs carry a zero-based index up to 65535. A completed tile can count to 65536.
    this.counts = new Uint32Array(length);
    this.coverage = new Uint8Array(length);
    this.stable = new Uint8Array(length);
    this.order = new Uint32Array(length);
    this.noise = new Uint16Array(length);
    // Links store tile indices plus one, with zero marking an empty link.
    this.next = new Uint32Array(length + 1);
    const priorities = prioritizeNoise ? INFLUENCE_PRIORITY_BASE + 256 : 1;
    this.first = new Uint32Array(priorities);
    this.last = new Uint32Array(priorities);
    this.batch = new Uint32Array(length);
    this.reset();
  }

  reset(adaptive = true, sampleLimit = adaptive ? MAX_LIGHTING_SAMPLES : EDGE_SAMPLES,
    background, minSamples = 0, influence, retain) {
    const canContinue = this.adaptive === adaptive;
    this.adaptive = adaptive;
    this.sampleLimit = sampleLimit;
    this.minSamples = minSamples;
    this.stable.fill(0);
    this.retainedTiles = 0;
    this.deferredCount = 0;
    if (retain) this.deferred ??= new Uint32Array(this.counts.length);
    this.freshGoal = Math.min(sampleLimit, minSamples);
    this.freshRemaining = 0;
    // Spread the first samples across the image with a fresh Fisher–Yates shuffle.
    const order = this.order;
    this.length = 0;
    for (let i = 0; i < order.length; i++) {
      if (!background?.[i] && retain?.[i] && this.counts[i] > 0) {
        // A finished tile can stay on screen. An unfinished tile keeps its
        // accumulation only if the new pass uses the same noise statistics.
        if (this.coverage[i] === RETIRED_TILE_COVERAGE) {
          this.retainedTiles++;
          continue;
        }
        if (canContinue && this.counts[i] < sampleLimit) {
          this.retainedTiles++;
          this.coverage[i] = RETAINED_TILE_COVERAGE;
          this.deferred[this.deferredCount++] = i;
          continue;
        }
      }
      this.counts[i] = 0;
      this.coverage[i] = background?.[i] ? BACKGROUND_TILE_COVERAGE : 0;
      if (!background?.[i]) order[this.length++] = i;
    }
    this.rebuildOrder(this.length, influence);
    if (this.deferredCount && this.freshGoal) this.freshRemaining = this.length;
    if (this.deferredCount && !this.freshRemaining) this.resumeRetained();
    this.batchSize = 0;
    this.probe = false;
  }

  reconsider() {
    if (!this.adaptive) return;
    if (this.batchSize) throw new Error('Resolve the current tile batch before reconsidering it.');
    this.deferredCount = 0;
    this.freshRemaining = 0;
    this.length = 0;
    this.stable.fill(0);
    // Exposure can reveal noise in a tile that already looked settled.
    // Preserve its radiance and requeue it at its previous sample count.
    for (let tile = 0; tile < this.counts.length; tile++) {
      if (this.coverage[tile] === BACKGROUND_TILE_COVERAGE || this.counts[tile] >= this.sampleLimit) continue;
      if (this.coverage[tile] === RETIRED_TILE_COVERAGE) this.coverage[tile] = PREVIEW_BLEND_SAMPLES;
      this.order[this.length++] = tile;
    }
    this.rebuildOrder(this.length);
  }

  rebuildOrder(length, influence) {
    this.first.fill(0);
    this.length = 0;
    this.highest = 0;
    const rankInfluence = this.prioritizeNoise && influence;
    this.influencePending = rankInfluence ? length : 0;
    // Complete the first sweep before recycling any influenced tile. Count-zero
    // tiles with no detected change still sit above the queue for later samples.
    this.noise.fill(this.prioritizeNoise && this.adaptive ? UNMEASURED_NOISE : 0);
    shuffle(this.order, length);
    for (let i = 0; i < length; i++) {
      const tile = this.order[i];
      if (rankInfluence) this.noise[tile] = INFLUENCE_PRIORITY_BASE + influence[tile];
      this.enqueue(tile);
    }
  }

  enqueue(tile) {
    const priority = this.noise[tile];
    const entry = tile + 1;
    if (this.first[priority]) this.next[this.last[priority]] = entry;
    else this.first[priority] = entry;
    this.last[priority] = entry;
    this.next[entry] = 0;
    this.highest = Math.max(this.highest, priority);
    this.length++;
  }

  dequeue() {
    while (!this.first[this.highest]) this.highest--;
    const entry = this.first[this.highest];
    this.first[this.highest] = this.next[entry];
    this.length--;
    return entry - 1;
  }

  resumeRetained() {
    for (let index = 0; index < this.deferredCount; index++) this.enqueue(this.deferred[index]);
    this.deferredCount = 0;
  }

  get active() { return this.length + this.batchSize + this.deferredCount; }

  take(jobs, limit) {
    if (this.batchSize) throw new Error('The previous tile batch is still pending.');
    this.batchSize = Math.min(limit, this.length);
    this.probe = false;
    for (let i = 0; i < this.batchSize; i++) {
      const tile = this.dequeue();
      this.batch[i] = tile;
      const count = this.counts[tile];
      const probe = this.adaptive && shouldCheckConvergence(count + 1);
      jobs[4 * i] = tile % this.columns;
      jobs[4 * i + 1] = Math.floor(tile / this.columns);
      jobs[4 * i + 2] = count;
      jobs[4 * i + 3] = Number(probe);
      this.probe ||= probe;
    }
    return this.batchSize;
  }

  present() {
    let changed = false;
    for (let i = 0; i < this.batchSize; i++) {
      const tile = this.batch[i];
      const count = ++this.counts[tile];
      const coverage = Math.min(count, PREVIEW_BLEND_SAMPLES);
      if (coverage <= this.coverage[tile]) continue;
      this.coverage[tile] = coverage;
      changed = true;
    }
    return changed;
  }

  complete(jobs, errors) {
    let retired = false;
    for (let i = 0; i < this.batchSize; i++) {
      const tile = this.batch[i];
      const count = this.counts[tile];
      if (this.noise[tile] >= INFLUENCE_PRIORITY_BASE) {
        this.noise[tile] = this.adaptive ? UNMEASURED_NOISE : 0;
        this.influencePending--;
      }
      if (this.freshRemaining && count === this.freshGoal) this.freshRemaining--;
      let settled = count >= this.sampleLimit;
      if (jobs[4 * i + 3]) {
        const error = errors[4 * i];
        // Keep the first passes in lockstep while a saved frame is visible.
        // Otherwise quiet tiles can hold stale lighting behind noisy neighbors.
        if (this.prioritizeNoise && count >= this.minSamples) this.noise[tile] = error;
        this.stable[tile] = error <= QUIET_NOISE ? this.stable[tile] + 1 : 0;
        // A quiet first check can miss rare indirect paths.
        settled ||= count >= this.minSamples && this.stable[tile] >= 2;
      }
      if (settled) {
        this.coverage[tile] = RETIRED_TILE_COVERAGE;
        retired = true;
      } else {
        this.enqueue(tile);
      }
    }
    if (this.deferredCount && !this.freshRemaining) this.resumeRetained();
    this.batchSize = 0;
    return retired;
  }
}

function radicalInverse(index, base) {
  let value = 0;
  for (let weight = 1 / base; index > 0; weight /= base) {
    value += (index % base) * weight;
    index = Math.floor(index / base);
  }
  return value;
}

// Pack two texels per Halton point for the camera and lighting hemispheres.
export const SAMPLE_TEXTURE_WIDTH = 128;
const sampleBases = [2, 3, 5, 7, 11, 13, 17, 19];

export function makeSampleCoordinates() {
  const coordinates = new Float32Array(MAX_LIGHTING_SAMPLES * sampleBases.length);
  for (let i = 0; i < MAX_LIGHTING_SAMPLES; i++) {
    for (let dimension = 0; dimension < sampleBases.length; dimension++) {
      const offset = dimension < 2 ? .5 : 0;
      coordinates[i * sampleBases.length + dimension] = radicalInverse(i + 1, sampleBases[dimension]) - offset;
    }
  }
  return coordinates;
}

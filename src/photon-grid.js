// Packed photon keys store the receiving surface in the low bits and the
// directional grid cell in the high bits. Surface 0 is reserved.
export const PHOTON_SURFACE_BITS = 12;
export const MAX_PHOTON_SURFACES = (1 << PHOTON_SURFACE_BITS) - 1;

export function photonKey(cell, surface) {
  return ((cell << PHOTON_SURFACE_BITS) | surface) >>> 0;
}

export const PHOTON_HASH_MULTIPLIER = 0x7feb352d;

export function photonHash(key) {
  const mixed = Math.imul(key ^ (key >>> 16), PHOTON_HASH_MULTIPLIER);
  return (mixed ^ (mixed >>> 15)) >>> 0;
}

// RGB half floats preserve the photon weights without sending Float32 triples.
export const PHOTON_RECORD_BYTES = 10;
export const CONDITIONAL_PHOTON_RECORD_BYTES = PHOTON_RECORD_BYTES + 4;
export const STACK_PHOTON_RECORD_BYTES = PHOTON_RECORD_BYTES + 8;
export const MAX_PHOTON_CELLS = 90000;

import { PHOTON_SURFACE_BITS, PHOTON_HASH_MULTIPLIER } from './photon-grid.js';

export const photonLookup = /* glsl */ `
  uniform highp sampler2D photonIrradiance;
  uniform highp usampler2D photonKeys;
  uniform uint photonMask;
  uniform int maxPhotonProbes;
  uniform vec3 photonOrigin, photonGrid;
  uniform float photonCellSize;
  vec4 photonCell(ivec3 at, int face, uint receiver) {
    ivec3 grid = ivec3(photonGrid);
    if (any(lessThan(at, ivec3(0))) || any(greaterThanEqual(at, grid))) return vec4(0.);
    uint index = uint(at.x + grid.x * (at.y + grid.y * (face + 6 * at.z)));
    uint key = (index << ${PHOTON_SURFACE_BITS}u) | receiver;
    uint mixed = (key ^ (key >> 16u)) * ${PHOTON_HASH_MULTIPLIER}u;
    uint slot = (mixed ^ (mixed >> 15u)) & photonMask;
    uint width = uint(textureSize(photonKeys, 0).x);
    for (int probe = 0; probe < maxPhotonProbes; probe++) {
      ivec2 texel = ivec2(slot % width, slot / width);
      uint stored = texelFetch(photonKeys, texel, 0).r;
      if (stored == key) return texelFetch(photonIrradiance, texel, 0);
      if (stored == 0u) break;
      slot = (slot + 1u) & photonMask;
    }
    return vec4(0.);
  }

  vec4 cachedIrradiance(vec3 point, vec3 normal, uint receiver) {
    vec3 cell = (point + normal * .002 - photonOrigin) / photonCellSize;
    vec3 n = abs(normal);
    int axis = n.x >= max(n.y, n.z) ? 0 : n.y >= n.z ? 1 : 2;
    int face = 2 * axis + (normal[axis] < 0. ? 1 : 0);
    int u = (axis + 1) % 3, v = (axis + 2) % 3;
    ivec3 at = ivec3(floor(cell - .5));
    at[axis] = int(floor(cell[axis]));
    vec3 fraction = fract(cell - .5);
    ivec3 stepU = ivec3(0), stepV = ivec3(0);
    stepU[u] = 1;
    stepV[v] = 1;
    // Interpolate only deposits from this receiving surface. Two parallel
    // ceilings on opposite sides of a wall may occupy the same grid cell.
    return mix(
      mix(photonCell(at, face, receiver), photonCell(at + stepU, face, receiver), fraction[u]),
      mix(photonCell(at + stepV, face, receiver), photonCell(at + stepV + stepU, face, receiver), fraction[u]),
      fraction[v]);
  }
`;

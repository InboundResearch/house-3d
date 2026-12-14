import { gzipSync } from 'node:zlib';
import { DataUtils, DoubleSide, Ray, Vector3 } from 'three';
import { MeshBVH } from 'three-mesh-bvh';
import { buildDoorGeometry } from './door-pose.mjs';
import { CONDITIONAL_PHOTON_RECORD_BYTES, MAX_PHOTON_CELLS, PHOTON_RECORD_BYTES,
  PHOTON_SURFACE_BITS, STACK_PHOTON_RECORD_BYTES, photonKey } from '../src/photon-grid.js';
import { buildStackGeometry, lightFixtureTags } from '../src/geometry.js';
import { BULB_RADIUS, DEFAULT_HOUSING_CLEARANCE, opaqueLightFixtures, resolveFloorLights } from '../src/lighting.js';

const CELL_SIZE = .3; // metres
const PHOTONS_PER_EMITTER = 16384;
const EPSILON = .002;
const GOLDEN_RATIO = (Math.sqrt(5) - 1) / 2;
// Use distinct azimuth and radius sequences at each reflection.
const REFLECTION_STEPS = [
  [.569840290998, .754877666247],
  [Math.sqrt(7) - 2, Math.sqrt(11) - 3],
  [Math.sqrt(13) - 3, Math.sqrt(17) - 4],
];

// All occupied cells store separate values for the six dominant normal
// directions so a thin wall's two faces do not share light.
function deposit(cells, point, normal, color, grid, receiver) {
  const { min, size } = grid;
  const axis = Math.abs(normal.x) >= Math.max(Math.abs(normal.y), Math.abs(normal.z)) ? 0
    : Math.abs(normal.y) >= Math.abs(normal.z) ? 1 : 2;
  const face = 2 * axis + Number(normal.getComponent(axis) < 0);
  const x = Math.floor((point.x + normal.x * EPSILON - min[0]) / CELL_SIZE);
  const y = Math.floor((point.y + normal.y * EPSILON - min[1]) / CELL_SIZE);
  const z = Math.floor((point.z + normal.z * EPSILON - min[2]) / CELL_SIZE);
  const index = photonKey(x + size[0] * (y + size[1] * (face + 6 * z)), receiver);
  const previous = cells.get(index);
  // Convert projected cell area to approximate area on the receiving surface.
  const projection = Math.abs(normal.getComponent(axis));
  if (previous) previous.addScaledVector(color, projection);
  else cells.set(index, new Vector3().addScaledVector(color, projection));
}

// Allow light to leave its own modeled shade near the bulb. Surfaces from
// other objects, including ceilings and walls, always block the photon.
function firstOutsideHousing(bvh, surfaces, ray, source, fixtureTag, clearance) {
  let near = EPSILON;
  for (;;) {
    const hit = bvh.raycastFirst(ray, DoubleSide, near);
    if (!hit || !fixtureTag || surfaces.getW(hit.face.a) !== fixtureTag ||
        hit.point.distanceToSquared(source) >= clearance ** 2) return hit;
    near = hit.distance + EPSILON;
  }
}

// Visit the closest surface under mutually exclusive door conditions. A
// candidate from an undecided door splits only the rays that can reach it.
function visitHits(staticHit, parts, ray, near, known, open, visit) {
  if (!parts.length) {
    if (staticHit) visit(staticHit, known, open);
    return;
  }
  const candidates = [];
  const far = staticHit?.distance ?? Infinity;
  for (const { bit, pose, bvh, colors, receivers } of parts) {
    if ((known & bit) && (open & bit) !== pose) continue;
    const hit = bvh.raycastFirst(ray, DoubleSide, near, far);
    if (hit) candidates.push({ hit: { ...hit, colors, receivers }, bit, pose });
  }
  candidates.sort((a, b) => a.hit.distance - b.hit.distance);
  for (const { hit, bit, pose } of candidates) {
    if (known & bit) {
      if ((open & bit) !== pose) continue;
      visit(hit, known, open);
      return;
    }
    known |= bit;
    visit(hit, known, (open & ~bit) | pose);
    open = (open & ~bit) | (bit ^ pose);
  }
  if (staticHit) visit(staticHit, known, open);
}

export function buildPhotonMap(scene, bindings, {
  diffuseBounces = REFLECTION_STEPS.length, bakeSky = false, doors = [], floorIds = scene.levels.map(level => level.id),
} = {}) {
  if (!Number.isInteger(diffuseBounces) || diffuseBounces < 0 || diffuseBounces > REFLECTION_STEPS.length) {
    throw new RangeError('Photon bounce count must be from zero through three.');
  }
  const conditionBits = doors.findLastIndex(door => !door.presentState) + 1;
  const wideConditions = conditionBits > 16;
  // The two masks fit exactly in one JS number at this size while baking.
  if (doors.length > 26) throw new RangeError('Too many live model bindings for the photon bake.');
  const conditionStride = 2 ** (wideConditions ? conditionBits : 16);
  const options = { textured: false, excludeFurniture: new Set(doors.map(door => door.itemId)) };
  const geometry = buildStackGeometry(scene, floorIds, options);
  const bvh = new MeshBVH(geometry, { maxDepth: 50 });
  const bounds = geometry.boundingBox.clone();
  const parts = doors.flatMap((door, index) => {
    // Parked cars affect direct rays without expanding the indirect light cache.
    if (door.presentState) return [];
    const receiverOffset = geometry.userData.floors?.get(door.levelId).receiverOffset ?? 0;
    const bit = 1 << index;
    return ['closed', 'open'].map(pose => {
      const part = buildDoorGeometry(scene, door, pose, false, receiverOffset);
      bounds.union(part.boundingBox);
      return { part, bit, pose: pose === 'open' ? bit : 0,
        bvh: new MeshBVH(part, { maxDepth: 50 }),
        colors: part.attributes.color, receivers: part.attributes.photonSurface };
    });
  });
  const min = bounds.min.toArray().map(value => value - CELL_SIZE);
  const size = bounds.max.toArray().map((value, axis) =>
    Math.ceil((value - min[axis]) / CELL_SIZE) + 1);
  const grid = { min, size };
  try {
    if (Math.max(size[0], size[1] * 6, size[2]) > 256
        || size.reduce((a, b) => a * b) > MAX_PHOTON_CELLS) {
      return null;
    }
    // For diffuse sky, launch into a disk that encloses the model from
    // every sampled direction. The flux is in units of unit sky radiance.
    const skyRadius = bounds.getSize(new Vector3()).length() * .5 + .01;
    const skyCenter = bounds.getCenter(new Vector3()).toArray();
    const photonCount = bakeSky ? 2 ** 22 : PHOTONS_PER_EMITTER;
    const emitters = bakeSky ? [{ position: skyCenter }] : resolveFloorLights(scene, bindings).flatMap(({ binding, positions, fixtureTags }) =>
      positions.map((position, i) => ({
        position, fixtureTag: fixtureTags[i], clearance: binding.shadow_radius ?? DEFAULT_HOUSING_CLEARANCE,
      })));
    const rays = Array.from({ length: diffuseBounces + 1 }, () => new Ray());
    const power = rays.map(() => new Vector3());
    const normal = new Vector3(), tangent = new Vector3(), bitangent = new Vector3();
    const basis = new Vector3(), albedo = new Vector3();
    const surfaceColors = geometry.attributes.color;
    const surfaces = geometry.attributes.uvLayer;
    const receivers = geometry.attributes.photonSurface;
    const fixtureTags = lightFixtureTags(scene);
    const shadeTags = new Set([...opaqueLightFixtures(scene, bindings)].map(id => fixtureTags.get(id)));
    const flux = 4 * Math.PI * (bakeSky ? skyRadius ** 2 : 1) / (photonCount * CELL_SIZE ** 2);
    const sourceFlux = new Vector3(flux, flux, flux);
    const maps = emitters.map(({ position, fixtureTag, clearance }, emitter) => {
      const source = new Vector3().fromArray(position);
      const conditions = new Map();
      const ray = rays[0];
      power[0].copy(sourceFlux);

      function trace(bounce, sample, known, open) {
        const current = rays[bounce];
        const staticHit = bounce === 0 ? firstOutsideHousing(bvh, surfaces, current, source, fixtureTag, clearance)
          : bvh.raycastFirst(current, DoubleSide);
        visitHits(staticHit, parts, current, bounce === 0 ? EPSILON : 0, known, open, (hit, required, opened) => {
          normal.copy(hit.face.normal);
          if (normal.dot(current.direction) > 0) normal.negate();
          // Tiny shades still reflect photons into the room. A coarse cell
          // cannot resolve their illuminated interior from the dark outside.
          if (hit.receivers || !shadeTags.has(surfaces.getW(hit.face.a))) {
            const condition = opened * conditionStride + required;
            if (!conditions.has(condition)) conditions.set(condition, new Map());
            const receiver = (hit.receivers ?? receivers).getX(hit.face.a);
            deposit(conditions.get(condition), hit.point, normal, power[bounce], grid, receiver);
          }
          if (bounce === diffuseBounces) return;

          power[bounce + 1].copy(power[bounce]).multiply(
            albedo.fromBufferAttribute(hit.colors ?? surfaceColors, hit.face.a));
          const next = rays[bounce + 1];
          const [azimuthStep, radiusStep] = REFLECTION_STEPS[bounce];
          const angle = 2 * Math.PI * ((sample * azimuthStep + emitter * .37) % 1);
          const radial = Math.sqrt((sample * radiusStep + emitter * .23) % 1);
          if (Math.abs(normal.y) < .9) basis.set(0, 1, 0);
          else basis.set(1, 0, 0);
          tangent.crossVectors(basis, normal).normalize();
          bitangent.crossVectors(normal, tangent);
          next.origin.copy(hit.point).addScaledVector(normal, EPSILON);
          next.direction.copy(normal).multiplyScalar(Math.sqrt(1 - radial * radial))
            .addScaledVector(tangent, radial * Math.cos(angle)).addScaledVector(bitangent, radial * Math.sin(angle));
          trace(bounce + 1, sample, required, opened);
        });
      }

      for (let i = 0; i < photonCount; i++) {
        const y = 1 - 2 * (i + .5) / photonCount;
        const length = Math.sqrt(1 - y * y);
        const phi = 2 * Math.PI * (i * GOLDEN_RATIO + emitter * .13);
        ray.direction.set(length * Math.cos(phi), y, length * Math.sin(phi));
        // Sample a projected disk perpendicular to each photon direction,
        // then place the origin on the outward-facing surface of the bulb.
        if (Math.abs(y) < .9) basis.set(0, 1, 0);
        else basis.set(1, 0, 0);
        tangent.crossVectors(basis, ray.direction).normalize();
        bitangent.crossVectors(ray.direction, tangent);
        const bulbAngle = 2 * Math.PI * ((i * .414213562373 + emitter * .23) % 1);
        const bulbRadial = Math.sqrt((i * .732050807569 + emitter * .19) % 1);
        const radius = bakeSky ? skyRadius : BULB_RADIUS;
        if (bakeSky) power[0].copy(sourceFlux).multiplyScalar(y <= 0 ? 1 : .13);
        ray.origin.copy(source)
          .addScaledVector(ray.direction, radius * (bakeSky ? -1 : Math.sqrt(1 - bulbRadial ** 2)))
          .addScaledVector(tangent, radius * bulbRadial * Math.cos(bulbAngle))
          .addScaledVector(bitangent, radius * bulbRadial * Math.sin(bulbAngle));
        trace(0, i, 0, 0);
      }
      return conditions;
    });
    const counts = maps.map(map => [...map.values()].reduce((sum, cells) => sum + cells.size, 0));
    const recordSize = wideConditions ? STACK_PHOTON_RECORD_BYTES
      : parts.length ? CONDITIONAL_PHOTON_RECORD_BYTES : PHOTON_RECORD_BYTES;
    const bytes = Buffer.alloc(counts.reduce((sum, count) => sum + count, 0) * recordSize);
    let offset = 0;
    for (const map of maps) {
      for (const [condition, cells] of [...map].sort(([a], [b]) => a - b)) {
        for (const [key, { x, y, z }] of [...cells].sort(([a], [b]) => a - b)) {
          bytes.writeUInt32LE(key, offset);
          bytes.writeUInt16LE(DataUtils.toHalfFloat(bakeSky ? .2126 * x + .7152 * y + .0722 * z : x), offset + 4);
          bytes.writeUInt16LE(DataUtils.toHalfFloat(bakeSky ? 0 : y), offset + 6);
          bytes.writeUInt16LE(DataUtils.toHalfFloat(bakeSky ? 0 : z), offset + 8);
          if (wideConditions) {
            bytes.writeUInt32LE(condition % conditionStride, offset + PHOTON_RECORD_BYTES);
            bytes.writeUInt32LE(Math.floor(condition / conditionStride), offset + PHOTON_RECORD_BYTES + 4);
          } else if (parts.length) bytes.writeUInt32LE(condition, offset + PHOTON_RECORD_BYTES);
          offset += recordSize;
        }
      }
    }
    const budget = 5 * 1024 * 1024;
    if (bytes.length > budget * 5) return null;
    let asset = gzipSync(bytes, { level: 9 });
    if (asset.length > budget) {
      // Group deposits on the same surface to improve compression. The cache
      // only requires each light's records to occupy a contiguous block.
      const bySurface = Buffer.allocUnsafe(bytes.length);
      let start = 0;
      for (const count of counts) {
        const offsets = Array.from({ length: count }, (_, index) => start + index * recordSize);
        offsets.sort((a, b) => bytes.readUInt32LE(a) - bytes.readUInt32LE(b));
        for (const [index, source] of offsets.entries()) {
          bytes.copy(bySurface, start + index * recordSize, source, source + recordSize);
        }
        start += count * recordSize;
      }
      asset = gzipSync(bySurface, { level: 9 });
    }
    if (asset.length > budget) return null;
    return { asset, min, size, cellSize: CELL_SIZE, diffuseBounces, counts, recordSize, surfaceBits: PHOTON_SURFACE_BITS };
  } finally {
    geometry.dispose();
    parts.forEach(({ part }) => part.dispose());
  }
}

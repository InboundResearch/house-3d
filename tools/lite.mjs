import { Color, DoubleSide, Ray, SRGBColorSpace, Vector2, Vector3 } from 'three';
import { MeshBVH } from 'three-mesh-bvh';
import { gzipSync } from 'node:zlib';
import { buildDoorGeometry } from './door-pose.mjs';
import { buildFloor } from '../src/geometry.js';
import { SHADE_TAG } from '../src/shade-position.js';
import { MAX_LIGHTS, opaqueLightFixtures, resolveFloorLights } from '../src/lighting.js';
import { LITE_VERTEX_BYTES, MAX_LITE_TEXTURES, MAX_LITE_TRIANGLES } from '../src/lite-geometry.js';

const EDGE_LIMIT = 1.3; // metres between lighting samples on broad surfaces
// Match repeated triangles across vertex numbering while keeping both windings.
function triangleKey(a, b, c) {
  const corners = [a, b, c].map(({ point }) =>
    [point.x, point.y, point.z].map(value => Math.round(value * 100000)).join(','));
  const first = corners.indexOf([...corners].sort()[0]);
  return [corners[first], corners[(first + 1) % 3], corners[(first + 2) % 3]].join('|');
}

export function buildLiteFloor(scene, bindings, levelId, doors = []) {
  const lights = resolveFloorLights(scene, bindings, levelId).map(({ binding, positions, powers, colorTemperatures }) => ({
    entityId: binding.entity_id, positions, powers, colorTemperatures,
  }));
  const sources = lights.flatMap(light => light.positions.map(position => new Vector3().fromArray(position)));
  if (sources.length > MAX_LIGHTS) throw new Error(`Too many light sources on mobile floor ${levelId}`);

  const opaqueFixtures = opaqueLightFixtures(scene, bindings);
  const mesh = bakeLiteMesh(scene, levelId, sources, opaqueFixtures, doors);
  if (!mesh) throw new Error(`Full raster floor ${levelId} exceeds the geometry budget`);
  return { ...mesh, lights };
}

function bakeLiteMesh(scene, levelId, sources, opaqueFixtures, doors) {
  const excludeFurniture = new Set(doors.map(door => door.itemId));
  const geometry = buildFloor(scene, levelId, { excludeFurniture });
  const parts = doors.flatMap(door => ['closed', 'open'].map(pose => {
    const part = buildDoorGeometry(scene, door, pose, true);
    return { part, bvh: part && new MeshBVH(part, { indirect: true, maxDepth: 50 }) };
  }));
  const architecture = sources.length ? buildFloor({
    ...scene, furniture: scene.furniture.filter(item =>
      item.kind === 'doorOrWindow' || item.ceilingDetail || opaqueFixtures.has(item.id)),
  }, levelId, { textured: false, excludeFurniture }) : null;
  const blockers = architecture && new MeshBVH(architecture, { maxDepth: 50 });
  const extraVertices = parts.reduce((sum, { part }) => sum + (part?.attributes.position.count ?? 0), 0);
  const maskWords = sources.length > 32 ? 2 : 1;
  const vertexStride = LITE_VERTEX_BYTES + 4 * (maskWords - 1);
  const bytes = new ArrayBuffer((MAX_LITE_TRIANGLES * 3 + extraVertices) * vertexStride);
  const ranges = [];
  const visibility = [];
  const occlusion = new Uint32Array(parts.length * maskWords);
  const visible = new Uint32Array(maskWords);
  const vertices = new DataView(bytes);
  const slots = new Map();
  const seenTriangles = new Set();
  let offset = 0;
  const ray = new Ray();
  const normal = new Vector3();
  const center = new Vector3();
  const delta = new Vector3();
  const tint = new Color();
  let rgb, slot, shine;

  function emit(a, b, c) {
    const edges = [a.point.distanceToSquared(b.point), b.point.distanceToSquared(c.point),
      c.point.distanceToSquared(a.point)];
    const edge = edges.indexOf(Math.max(...edges));
    if (edges[edge] > EDGE_LIMIT ** 2) {
      const corners = [a, b, c];
      const first = corners[edge], second = corners[(edge + 1) % 3], opposite = corners[(edge + 2) % 3];
      const middle = {
        point: first.point.clone().lerp(second.point, .5),
        uv: first.uv.clone().lerp(second.uv, .5),
      };
      return emit(first, middle, opposite) && emit(middle, second, opposite);
    }
    if (offset >= bytes.byteLength) return false;
    center.copy(a.point).add(b.point).add(c.point).multiplyScalar(1 / 3);
    for (const { point, uv } of [a, b, c]) {
      // Nudge inward to sample this side of a corner, then offset from the surface.
      ray.origin.copy(point).lerp(center, .015).addScaledVector(normal, .003);
      visible.fill(0);
      occlusion.fill(0);
      sources.forEach((source, i) => {
        delta.copy(source).sub(ray.origin);
        const distance = delta.length();
        if (distance > .01 && delta.dot(normal) > 0 && !blockers.raycastFirst(
          ray.set(ray.origin, delta.divideScalar(distance)), DoubleSide, .002, distance - .01,
        )) {
          const bit = 1 << (i % 32), word = i >>> 5;
          visible[word] |= bit;
          parts.forEach(({ bvh }, index) => {
            if (bvh?.raycastFirst(ray, DoubleSide, .002, distance - .01)) occlusion[index * maskWords + word] |= bit;
          });
        }
      });
      for (let index = 0; index < doors.length; index++) {
        const start = index * 2 * maskWords;
        const masks = occlusion.subarray(start, start + 2 * maskWords);
        if (masks.some(Boolean)) visibility.push(offset / vertexStride, index, ...masks);
      }
      vertices.setFloat32(offset, point.x, true);
      vertices.setFloat32(offset + 4, point.y, true);
      vertices.setFloat32(offset + 8, point.z, true);
      vertices.setInt8(offset + 12, Math.round(normal.x * 127));
      vertices.setInt8(offset + 13, Math.round(normal.y * 127));
      vertices.setInt8(offset + 14, Math.round(normal.z * 127));
      vertices.setUint8(offset + 15, shine);
      vertices.setUint32(offset + 16, (rgb << 8) | slot);
      vertices.setUint32(offset + 20, visible[0], true);
      if (maskWords === 2) vertices.setUint32(offset + LITE_VERTEX_BYTES, visible[1], true);
      vertices.setFloat32(offset + 24, uv.x, true);
      vertices.setFloat32(offset + 28, uv.y, true);
      offset += vertexStride;
    }
    return true;
  }

  function bakePart(part) {
    const start = offset / vertexStride;
    if (!part) {
      ranges.push([start, 0]);
      return true;
    }
    const { position, color, uvLayer } = part.attributes;
    const vertex = i => ({
      point: new Vector3().fromBufferAttribute(position, i),
      uv: new Vector2(uvLayer.getX(i), uvLayer.getY(i)),
    });
    seenTriangles.clear();
    for (let i = 0; i < position.count; i += 3) {
      const tag = uvLayer.getW(i);
      if (tag === 1) continue; // Overhead surfaces still block baked lighting.
      const a = vertex(i), b = vertex(i + 1), c = vertex(i + 2);
      normal.copy(b.point).sub(a.point).cross(delta.copy(c.point).sub(a.point));
      if (normal.lengthSq() < 1e-14) continue;
      const key = triangleKey(a, b, c);
      if (seenTriangles.has(key)) continue;
      seenTriangles.add(key);
      normal.normalize();
      rgb = tint.fromBufferAttribute(color, i).getHex(SRGBColorSpace);
      shine = Math.round(color.getW(i) * 255);
      const layer = uvLayer.getZ(i);
      if (layer && !slots.has(layer)) {
        if (slots.size >= MAX_LITE_TEXTURES) throw new Error(`Too many textures on mobile floor ${levelId}`);
        slots.set(layer, slots.size + 1);
      }
      // Slots above the atlas range identify a shade clipped in the shader.
      slot = tag >= SHADE_TAG ? MAX_LITE_TEXTURES + 1 + tag - SHADE_TAG : slots.get(layer) ?? 0;
      if (!emit(a, b, c)) return false;
    }
    ranges.push([start, offset / vertexStride - start]);
    return true;
  }
  try {
    if (![geometry, ...parts.map(({ part }) => part)].every(bakePart)) return null;
  } finally {
    geometry.dispose();
    architecture?.dispose();
    parts.forEach(({ part }) => part?.dispose());
  }
  const [shell, ...poses] = ranges;
  let maxVertices = shell[1];
  for (let i = 0; i < poses.length; i += 2) maxVertices += Math.max(poses[i][1], poses[i + 1][1]);
  if (maxVertices > MAX_LITE_TRIANGLES * 3) return null;
  const masks = Buffer.alloc(visibility.length * 4);
  visibility.forEach((value, index) => masks.writeUInt32LE(value, index * 4));
  const asset = gzipSync(Buffer.concat([Buffer.from(bytes, 0, offset), masks]), { level: 9 });
  const partsLayout = parts.length || maskWords === 2
    ? { ranges, vertexBytes: offset, ...(maskWords === 2 ? { maskWords } : {}) } : undefined;
  return { asset, layers: [...slots.keys()].map(layer => layer - 1), partsLayout };
}

import { gzipSync } from 'node:zlib';
import { MeshBVH, SAH } from 'three-mesh-bvh';
import { mergeGeometries, mergeVertices } from 'three/addons/utils/BufferGeometryUtils.js';
import { buildStackGeometry } from '../src/geometry.js';
import { STACK_GEOMETRY_ATTRIBUTES } from '../src/stack-geometry.js';
import { packSmoothNormals } from './smooth-normals.mjs';
import { buildDoorGeometry } from './door-pose.mjs';

export function bakeStackGeometry(scene, floorIds, doors) {
  const shell = buildStackGeometry(scene, floorIds, { excludeFurniture: new Set(doors.map(door => door.itemId)) });
  const parts = [shell];
  const vehicles = new Set(scene.furniture.filter(item => item.planSymbol === 'vehicle').map(item => item.id));
  let geometry;
  try {
    doors.forEach((door, index) => {
      const { receiverOffset } = shell.userData.floors.get(door.levelId);
      for (const pose of ['closed', 'open']) {
        const placed = buildDoorGeometry(scene, door, pose, true, receiverOffset);
        if (!placed) continue;
        const uv = placed.attributes.uvLayer;
        for (let i = 0; i < uv.count; i++) {
          // The two low bits encode open and hidden-from-camera respectively.
          uv.setW(i, 2 + 4 * index + Number(pose === 'open') + 2 * Number(uv.getW(i) > .5));
        }
        if (door.presentState && vehicles.has(door.itemId)) packSmoothNormals(placed);
        parts.push(mergeVertices(placed, 1e-6));
        placed.dispose();
      }
    });
    geometry = mergeGeometries(parts);
    const bvh = new MeshBVH(geometry, { strategy: SAH, targetLeafSize: 8, maxDepth: 50 });
    const { roots: [root], index, version } = MeshBVH.serialize(bvh, { cloneBuffers: false });
    const packedIndex = index instanceof Uint32Array ? index : Uint32Array.from(index);
    const arrays = Object.keys(STACK_GEOMETRY_ATTRIBUTES).map(name => geometry.attributes[name].array);
    const bytes = Buffer.concat([
      ...[...arrays, packedIndex].map(array => Buffer.from(array.buffer, array.byteOffset, array.byteLength)),
      Buffer.from(root),
    ]);
    const floors = [...shell.userData.floors].map(([id, { bounds, receiverEnd, floorElevation }]) =>
      ({ id, receiverEnd, floorElevation, min: bounds.min.toArray(), max: bounds.max.toArray() }));
    return { asset: gzipSync(bytes, { level: 6 }), floors, vertexCount: geometry.attributes.position.count,
      indexCount: index.length, rootBytes: root.byteLength, bvhVersion: version };
  } finally {
    geometry?.dispose();
    parts.forEach(part => part.dispose());
  }
}

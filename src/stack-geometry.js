import { Box3, BufferAttribute, BufferGeometry, Vector3 } from 'three';
import { MeshBVH } from 'three-mesh-bvh';

export const STACK_GEOMETRY_ATTRIBUTES = { position: 3, color: 4, uvLayer: 4, photonSurface: 1 };

export function threadBVHBounds({ bvhBounds, bvhContents }) {
  const bounds = bvhBounds.image.data;
  const contents = bvhContents.image.data;
  // The bounds texture has an unused fourth component on each min-bound
  // texel. Store the node to visit when this subtree has been skipped or read.
  const pending = [0, 0];
  while (pending.length) {
    const escape = pending.pop();
    const node = pending.pop();
    bounds[node * 8 + 3] = escape;
    const info = contents[node * 2];
    if ((info >>> 16) === 0) {
      const right = node + contents[node * 2 + 1];
      pending.push(right, escape, node + 1, right);
    }
  }
  bvhBounds.needsUpdate = true;
}

export function decodeStackGeometry(buffer, layout) {
  const { vertexCount, indexCount, rootBytes, bvhVersion, floors } = layout;
  const stride = Object.values(STACK_GEOMETRY_ATTRIBUTES).reduce((sum, size) => sum + size, 0);
  const rootOffset = (vertexCount * stride + indexCount) * 4;
  if (rootOffset + rootBytes !== buffer.byteLength || !vertexCount || !indexCount || !rootBytes) {
    throw new Error('The building geometry does not match the manifest.');
  }
  const geometry = new BufferGeometry();
  let offset = 0;
  for (const [name, size] of Object.entries(STACK_GEOMETRY_ATTRIBUTES)) {
    const data = new Float32Array(buffer, offset, vertexCount * size);
    geometry.setAttribute(name, new BufferAttribute(data, size));
    offset += data.byteLength;
  }
  const index = new Uint32Array(buffer, offset, indexCount);
  geometry.setIndex(new BufferAttribute(index, 1));
  geometry.userData.floors = new Map(floors.map(({ id, min, max, ...floor }) => [id, {
    ...floor, bounds: new Box3(new Vector3(...min), new Vector3(...max)),
  }]));
  const bvh = MeshBVH.deserialize({ roots: [buffer.slice(rootOffset)], index, version: bvhVersion }, geometry);
  return { geometry, bvh };
}

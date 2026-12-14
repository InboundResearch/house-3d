import { BufferAttribute, BufferGeometry, Color, IntType } from 'three';

// Little-endian records: XYZ, normal and shininess, sRGB and texture slot,
// lamp visibility, and UV. Floors with over 32 sources append a second mask.
export const LITE_VERTEX_BYTES = 32;
// For floors with sensed doors, sparse records follow all vertex ranges:
// vertex index, door index, and the blocked lamp masks for both poses.
export const LITE_VISIBILITY_BYTES = 16;
export const MAX_LITE_TRIANGLES = 1_200_000;
export const MAX_LITE_TEXTURES = 128;

export function decodeLiteGeometry(buffer, layout, doorMask = 0) {
  const vertexBytes = layout?.vertexBytes ?? buffer.byteLength;
  const maskWords = layout?.maskWords ?? 1;
  const vertexStride = LITE_VERTEX_BYTES + 4 * (maskWords - 1);
  const visibilityStride = LITE_VISIBILITY_BYTES + 8 * (maskWords - 1);
  const total = vertexBytes / vertexStride;
  const ranges = layout?.ranges.filter((_, index) => index === 0
    || ((index - 1) % 2) === ((doorMask >>> Math.floor((index - 1) / 2)) & 1)) ?? [[0, total]];
  const count = ranges.reduce((sum, [, length]) => sum + length, 0);
  if (![1, 2].includes(maskWords) || !Number.isInteger(total)
      || !count || count % 3 !== 0 || count > MAX_LITE_TRIANGLES * 3
      || vertexBytes > buffer.byteLength || (buffer.byteLength - vertexBytes) % visibilityStride) {
    throw new Error('The mobile floor mesh has an invalid size.');
  }
  const packed = new DataView(buffer);
  const positions = new Float32Array(count * 3);
  const normals = new Int8Array(count * 3);
  const shine = new Uint8Array(count);
  const colors = new Float32Array(count * 3);
  const visibility = new Uint32Array(count * 2);
  const uv = new Float32Array(count * 3);
  const color = new Color();
  const blocked = layout ? new Uint32Array(total * maskWords) : null;
  for (let offset = vertexBytes; offset < buffer.byteLength; offset += visibilityStride) {
    const vertex = packed.getUint32(offset, true);
    const door = packed.getUint32(offset + 4, true);
    const poseOffset = offset + 8 + 4 * maskWords * ((doorMask >>> door) & 1);
    for (let word = 0; word < maskWords; word++) {
      blocked[vertex * maskWords + word] |= packed.getUint32(poseOffset + 4 * word, true);
    }
  }
  let i = 0;
  for (const [start, length] of ranges) for (let vertex = start; vertex < start + length; vertex++, i++) {
    const offset = vertex * vertexStride;
    for (let axis = 0; axis < 3; axis++) {
      positions[i * 3 + axis] = packed.getFloat32(offset + axis * 4, true);
      normals[i * 3 + axis] = packed.getInt8(offset + 12 + axis);
    }
    shine[i] = packed.getUint8(offset + 15);
    color.setHex(packed.getUint32(offset + 16) >>> 8).toArray(colors, i * 3);
    uv[i * 3 + 2] = packed.getUint8(offset + 19);
    visibility[i * 2] = packed.getUint32(offset + 20, true) & ~(blocked?.[vertex * maskWords] ?? 0);
    if (maskWords === 2) {
      visibility[i * 2 + 1] = packed.getUint32(offset + LITE_VERTEX_BYTES, true) & ~blocked[vertex * 2 + 1];
    }
    uv[i * 3] = packed.getFloat32(offset + 24, true);
    uv[i * 3 + 1] = packed.getFloat32(offset + 28, true);
  }
  const geometry = new BufferGeometry();
  geometry.setAttribute('position', new BufferAttribute(positions, 3));
  geometry.setAttribute('normal', new BufferAttribute(normals, 3, true));
  geometry.setAttribute('color', new BufferAttribute(colors, 3));
  geometry.setAttribute('surfaceShine', new BufferAttribute(shine, 1, true));
  geometry.setAttribute('surfaceUV', new BufferAttribute(uv, 3));
  const mask = new BufferAttribute(visibility, 2);
  mask.gpuType = IntType;
  geometry.setAttribute('lightMask', mask);
  geometry.computeBoundingBox();
  return geometry;
}

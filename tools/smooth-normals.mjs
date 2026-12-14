import { Vector3 } from 'three';

// Work before welding. Keep different finishes and hard creases separate,
// even when the imported triangles share the same corner coordinates.
export function packSmoothNormals({ attributes: { position, color, uvLayer } }) {
  const corners = new Map();
  const groups = [];
  const faces = [];
  const a = new Vector3(), b = new Vector3(), c = new Vector3(), edge = new Vector3();
  for (let i = 0; i < position.count; i += 3) {
    a.fromBufferAttribute(position, i);
    b.fromBufferAttribute(position, i + 1);
    c.fromBufferAttribute(position, i + 2);
    const areaNormal = edge.subVectors(b, a).cross(c.sub(a)).clone();
    if (areaNormal.lengthSq() === 0) continue;
    const face = { areaNormal, normal: areaNormal.clone().normalize() };
    faces[i / 3] = face;
    for (let j = i; j < i + 3; j++) {
      const key = [
        Math.round(position.getX(j) * 1e5), Math.round(position.getY(j) * 1e5), Math.round(position.getZ(j) * 1e5),
        color.getX(j), color.getY(j), color.getZ(j), color.getW(j), uvLayer.getZ(j),
      ].join(',');
      if (!corners.has(key)) corners.set(key, []);
      groups[j] = corners.get(key);
      groups[j].push(face);
    }
  }
  const smoothed = new Vector3();
  // Keep the integer pose tag, texture layer and quantized shininess
  // readable. Fractions carry the three signed normal components.
  const pack = component => .25 + .125 * component;
  for (let i = 0; i < position.count; i++) {
    const face = faces[Math.floor(i / 3)];
    if (!face) continue;
    smoothed.set(0, 0, 0);
    for (const neighbor of groups[i]) {
      if (face.normal.dot(neighbor.normal) >= .72) smoothed.add(neighbor.areaNormal);
    }
    smoothed.normalize();
    uvLayer.setZ(i, uvLayer.getZ(i) + pack(smoothed.x));
    uvLayer.setW(i, uvLayer.getW(i) + pack(smoothed.y));
    color.setW(i, Math.round(color.getW(i) * 255) + pack(smoothed.z));
  }
}

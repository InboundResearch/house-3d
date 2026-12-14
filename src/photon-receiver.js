import { BufferAttribute, BufferGeometry } from 'three';

function clip(polygon, [a, b, c, d], positionOffset) {
  const distances = polygon.map(vertex =>
    a * vertex[positionOffset] + b * vertex[positionOffset + 1] + c * vertex[positionOffset + 2] + d);
  if (distances.every(distance => distance >= 0)) return [polygon, []];
  if (distances.every(distance => distance <= 0)) return [[], polygon];

  const inside = [], outside = [];
  for (let i = 0; i < polygon.length; i++) {
    const next = (i + 1) % polygon.length, from = distances[i], to = distances[next];
    const vertex = polygon[i];
    if (from >= 0) inside.push(vertex);
    if (from <= 0) outside.push(vertex);
    if (from * to < 0) {
      const t = from / (from - to);
      const intersection = vertex.map((value, component) => value + t * (polygon[next][component] - value));
      inside.push(intersection);
      outside.push(intersection);
    }
  }
  return [inside, outside];
}

// Clip independent triangles into convex cache regions. New vertices keep the
// original winding, finish and UVs, so the split changes only photon lookup.
export function partitionPhotonReceivers(geometry, regions) {
  if (!regions.length) return geometry;
  let stride = 0;
  const attributes = Object.entries(geometry.attributes).map(([name, attribute]) => {
    const offset = stride;
    stride += attribute.itemSize;
    return { name, attribute, offset, values: [] };
  });
  const positionOffset = attributes.find(({ name }) => name === 'position').offset;
  const receiverOffset = attributes.find(({ name }) => name === 'photonSurface').offset;
  const output = [];

  function vertexAt(index) {
    return attributes.flatMap(({ attribute }) => {
      const size = attribute.itemSize;
      return Array.from(attribute.array.subarray(index * size, (index + 1) * size));
    });
  }

  function append(polygon, receiver) {
    for (let i = 1; i < polygon.length - 1; i++) {
      for (const vertex of [polygon[0], polygon[i], polygon[i + 1]]) {
        for (let component = 0; component < stride; component++) {
          output.push(component === receiverOffset && receiver != null ? receiver : vertex[component]);
        }
      }
    }
  }

  for (let i = 0; i < geometry.attributes.position.count; i += 3) {
    let unassigned = [[vertexAt(i), vertexAt(i + 1), vertexAt(i + 2)]];
    for (const { receiver, planes } of regions) {
      const remainder = [];
      for (let polygon of unassigned) {
        for (const plane of planes) {
          const [inside, outside] = clip(polygon, plane, positionOffset);
          if (outside.length >= 3) remainder.push(outside);
          polygon = inside;
          if (polygon.length < 3) break;
        }
        append(polygon, receiver);
      }
      unassigned = remainder;
    }
    for (const polygon of unassigned) append(polygon);
  }

  const result = new BufferGeometry();
  for (const { name, attribute, offset, values } of attributes) {
    const size = attribute.itemSize;
    for (let i = offset; i < output.length; i += stride) {
      for (let component = 0; component < size; component++) values.push(output[i + component]);
    }
    result.setAttribute(name, new BufferAttribute(Float32Array.from(values), size));
  }
  geometry.dispose();
  return result;
}

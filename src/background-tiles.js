import { Box3, Matrix4, Vector3, Vector4 } from 'three';
import { TILE_SIZE } from './sampling.js';

const SCREEN_PADDING = 1;

// Use the same first-vertex receiver as the primary-ray visibility test.
// The packed geometry contains both poses of every sensed door.
export function rayFloorBounds(geometry) {
  const floors = [...geometry.userData.floors.values()].map(({ receiverEnd }) => ({
    receiverEnd, bounds: new Box3(),
  }));
  const byReceiver = [];
  for (const floor of floors) {
    while (byReceiver.length <= floor.receiverEnd) byReceiver.push(floor.bounds);
  }

  const indices = geometry.index.array;
  const receivers = geometry.attributes.photonSurface.array;
  const positions = geometry.attributes.position;
  const vertex = new Vector3();
  for (let face = 0; face < indices.length; face += 3) {
    const target = byReceiver[receivers[indices[face]]];
    if (!target) return [{ receiverEnd: 0, bounds: geometry.boundingBox }];
    for (let corner = 0; corner < 3; corner++) {
      target.expandByPoint(vertex.fromBufferAttribute(positions, indices[face + corner]));
    }
  }
  return floors;
}

function cross(a, b, c) {
  return (b.x - a.x) * (c.y - a.y) - (b.y - a.y) * (c.x - a.x);
}

function halfHull(points) {
  const hull = [];
  for (const point of points) {
    while (hull.length >= 2 && cross(hull.at(-2), hull.at(-1), point) <= 0) hull.pop();
    hull.push(point);
  }
  hull.pop();
  return hull;
}

function footprint(bounds, viewProjection, width, height) {
  // Pad for the GPU triangle intersection tolerance and projection rounding.
  const padding = 0.002 + 0.00005 * bounds.getSize(new Vector3()).length();
  const { min, max } = bounds.clone().expandByScalar(padding);
  const points = [];
  for (const x of [min.x, max.x]) {
    for (const y of [min.y, max.y]) {
      for (const z of [min.z, max.z]) {
        const point = new Vector4(x, y, z, 1).applyMatrix4(viewProjection);
        // A near-plane intersection needs clipping first. Keep all tiles in
        // that view so walking up to or inside a wall cannot remove geometry.
        if (!(point.w > 0 && point.z + point.w > 0)) return null;
        const px = (1 + point.x / point.w) * width / 2;
        const py = (1 + point.y / point.w) * height / 2;
        if (!Number.isFinite(px) || !Number.isFinite(py)) return null;
        points.push({ x: px, y: py });
      }
    }
  }
  points.sort((a, b) => a.x - b.x || a.y - b.y);
  const hull = [...halfHull(points), ...halfHull(points.slice().reverse())];
  if (hull.length < 3) return null;

  // An axis-aligned tile can be separated from the convex hull by one of
  // these hull edges or by a horizontal or vertical axis.
  const edges = hull.map((a, i) => {
    const b = hull[(i + 1) % hull.length];
    const x = b.y - a.y, y = a.x - b.x;
    return { x, y, max: x * a.x + y * a.y + SCREEN_PADDING * Math.hypot(x, y) };
  });
  return {
    left: points[0].x - SCREEN_PADDING, right: points.at(-1).x + SCREEN_PADDING,
    bottom: Math.min(...points.map(p => p.y)) - SCREEN_PADDING,
    top: Math.max(...points.map(p => p.y)) + SCREEN_PADDING,
    edges,
  };
}

export function findBackgroundTiles(floors, visibleReceiverMax, camera, width, height) {
  const matrix = new Matrix4().multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse);
  const visible = [];
  for (const { receiverEnd, bounds } of floors) {
    // A floor with some visible receivers still has to be included as a whole.
    if (!bounds.isEmpty()) {
      const projected = footprint(bounds, matrix, width, height);
      if (!projected) return undefined;
      visible.push(projected);
    }
    if (receiverEnd >= visibleReceiverMax) break;
  }
  if (!visible.length) return undefined;

  const columns = Math.ceil(width / TILE_SIZE), rows = Math.ceil(height / TILE_SIZE);
  const background = new Uint8Array(columns * rows);
  for (let row = 0; row < rows; row++) {
    const y0 = row * TILE_SIZE, y1 = Math.min(y0 + TILE_SIZE, height);
    for (let column = 0; column < columns; column++) {
      const x0 = column * TILE_SIZE, x1 = Math.min(x0 + TILE_SIZE, width);
      const mayHit = visible.some(({ left, right, bottom, top, edges }) =>
        x1 >= left && x0 <= right && y1 >= bottom && y0 <= top
        && edges.every(({ x, y, max }) => x * (x < 0 ? x1 : x0) + y * (y < 0 ? y1 : y0) <= max));
      if (!mayHit) background[row * columns + column] = 1;
    }
  }
  return background;
}

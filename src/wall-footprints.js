// Plan coordinates are in centimeters. A footprint uses local coordinates
// along and across its wall, so opening cuts keep their original offsets.
export const ARCHITECTURAL_JOIN_DISTANCE = 2.5;
const JOIN_OVERLAP = .3;
const MITER_LIMIT = 4;

const cross = ([ax, ay], [bx, by]) => ax * by - ay * bx;
const dot = ([ax, ay], [bx, by]) => ax * bx + ay * by;
const subtract = ([ax, ay], [bx, by]) => [ax - bx, ay - by];
const nearby = (a, b) => Math.hypot(...subtract(a.point, b.point)) <= ARCHITECTURAL_JOIN_DISTANCE;

function prepareWall(wall) {
  const start = [Number(wall.xStart), Number(wall.yStart)];
  const end = [Number(wall.xEnd), Number(wall.yEnd)];
  const delta = subtract(end, start);
  const length = Math.hypot(...delta);
  if (!length) return null;

  const direction = delta.map(value => value / length);
  const halfWidth = Number(wall.thickness ?? 10) / 2;
  const footprint = {
    wall, start, direction, length, halfWidth,
    points: [[0, -halfWidth], [length, -halfWidth], [length, halfWidth], [0, halfWidth]],
  };
  footprint.ends = [
    { footprint, point: start, direction, reference: wall.wallAtStart, atStart: true },
    { footprint, point: end, direction: direction.map(value => -value), reference: wall.wallAtEnd, atStart: false },
  ];
  return footprint;
}

function offsetPoint(end, side) {
  const [x, y] = end.point;
  const [dx, dy] = end.direction;
  const offset = side * end.footprint.halfWidth;
  return [x - dy * offset, y + dx * offset];
}

function miterPoint(a, b, side, determinant) {
  const aOffset = offsetPoint(a, side);
  const bOffset = offsetPoint(b, -side);
  const along = cross(subtract(bOffset, aOffset), b.direction) / determinant;
  return aOffset.map((value, axis) => value + along * a.direction[axis]);
}

function cornerOffsets({ footprint, atStart }, left, right) {
  const along = point => dot(subtract(point, footprint.start), footprint.direction);
  return [[atStart ? 3 : 1, along(left)], [atStart ? 0 : 2, along(right)]];
}

function validMiter(end, offsets) {
  const { footprint, atStart } = end;
  // A short, explicitly joined return can need more than half its length
  // at each end while leaving both longitudinal edges in order.
  if (!footprint.wall.wallAtStart || !footprint.wall.wallAtEnd) {
    const inward = along => atStart ? along : footprint.length - along;
    return offsets.every(([, along]) => inward(along) <= footprint.length / 2);
  }
  const oppositeCorners = [1, 0, 3, 2];
  return offsets.every(([index, along]) => {
    const [opposite] = footprint.points[oppositeCorners[index]];
    return atStart ? along < opposite : along > opposite;
  });
}

function extendEnd(end, left, right = left) {
  const { footprint, atStart } = end;
  const sign = atStart ? -1 : 1;
  footprint.points[atStart ? 3 : 1][0] += sign * left;
  footprint.points[atStart ? 0 : 2][0] += sign * right;
}

function join(a, b) {
  // Match the opposite sides of two rays pointing away from the same joint.
  const determinant = cross(a.direction, b.direction);
  if (Math.abs(determinant) < 1e-5) {
    const delta = subtract(a.point, b.point);
    const gap = dot(delta, a.direction);
    if (gap > 0 && dot(a.direction, b.direction) < -.99 && Math.abs(cross(delta, a.direction)) < JOIN_OVERLAP) {
      extendEnd(a, gap / 2 + JOIN_OVERLAP);
      extendEnd(b, gap / 2 + JOIN_OVERLAP);
    }
    return;
  }
  const left = miterPoint(a, b, 1, determinant);
  const right = miterPoint(a, b, -1, determinant);
  const reach = MITER_LIMIT * Math.max(a.footprint.halfWidth, b.footprint.halfWidth);
  const aCorners = cornerOffsets(a, left, right);
  const bCorners = cornerOffsets(b, right, left);
  if ([a, b].some(end => [left, right].some(point =>
    Math.abs(dot(subtract(point, end.point), end.direction)) > reach))) return;
  if (!validMiter(a, aCorners) || !validMiter(b, bCorners)) return;
  for (const [index, along] of aCorners) a.footprint.points[index][0] = along;
  for (const [index, along] of bCorners) b.footprint.points[index][0] = along;
}

// A branch can stop just short of a continuous wall without sharing one
// of its endpoints. Join across its cap only when both corners meet a face.
function joinBranches(ends, footprints, paired) {
  const sides = footprints.flatMap(footprint => [[0, 1], [2, 3]].map(([a, b]) => {
    const point = wallPlanPoint(footprint, footprint.points[a]);
    const delta = subtract(wallPlanPoint(footprint, footprint.points[b]), point);
    return { footprint, point, delta };
  }));
  for (const end of ends) {
    if (paired.has(end) || end.reference) continue;
    const outward = end.direction.map(value => -value);
    const corners = [offsetPoint(end, 1), offsetPoint(end, -1)];
    let nearest;
    for (const { footprint, point, delta } of sides) {
      if (footprint === end.footprint) continue;
      const determinant = cross(outward, delta);
      // Consider the approached side and ignore very shallow intersections.
      if (determinant >= -.25 * Math.hypot(...delta)) continue;
      const projections = corners.map(corner => {
        const offset = subtract(point, corner);
        return { reach: cross(offset, delta) / determinant, along: cross(offset, outward) / determinant };
      });
      if (projections.some(({ along }) => along < 0 || along > 1)) continue;
      const reaches = projections.map(({ reach }) => reach);
      const far = Math.max(...reaches);
      if (far <= 0 || far > ARCHITECTURAL_JOIN_DISTANCE || (nearest && nearest.far <= far)) continue;
      nearest = { far, reaches };
    }
    if (nearest) extendEnd(end, ...nearest.reaches.map(reach => Math.max(0, reach + JOIN_OVERLAP)));
  }
}

export function wallFootprints(walls) {
  const footprints = walls.map(prepareWall).filter(Boolean);
  const byId = new Map(footprints.filter(({ wall }) => wall.id).map(footprint => [footprint.wall.id, footprint]));
  const ends = footprints.flatMap(footprint => footprint.ends);
  const paired = new Set();

  function pair(a, b) {
    if (!b || paired.has(a) || paired.has(b)) return;
    paired.add(a);
    paired.add(b);
    join(a, b);
  }

  for (const end of ends) {
    const other = byId.get(end.reference);
    if (!other || other === end.footprint) continue;
    const neighbor = other.ends.find(candidate => nearby(end, candidate) &&
      (!candidate.reference || candidate.reference === end.footprint.wall.id));
    pair(end, neighbor);
  }
  for (const end of ends) {
    if (paired.has(end) || end.reference) continue;
    // Generated outlines have no wall IDs. Join an unambiguous shared endpoint
    // while leaving branch junctions and deliberate disconnected ends alone.
    const adjacent = ends.filter(other => other.footprint !== end.footprint && nearby(end, other));
    if (adjacent.length === 1 && !adjacent[0].reference) pair(end, adjacent[0]);
  }
  joinBranches(ends, footprints, paired);
  return footprints;
}

function clipAlong(points, boundary, side) {
  const clipped = [];
  for (let i = 0; i < points.length; i++) {
    const a = points[(i + points.length - 1) % points.length], b = points[i];
    const insideA = (a[0] - boundary) * side >= 0, insideB = (b[0] - boundary) * side >= 0;
    if (insideA !== insideB && a[0] !== boundary && b[0] !== boundary) {
      const t = (boundary - a[0]) / (b[0] - a[0]);
      clipped.push([boundary, a[1] + t * (b[1] - a[1])]);
    }
    if (insideB) clipped.push(b);
  }
  return clipped;
}

export function sliceWallFootprint(footprint, start, end) {
  let points = footprint.points;
  // The first and last opening slabs include the exterior part of a miter.
  if (start > 0) points = clipAlong(points, start, 1);
  if (end < footprint.length) points = clipAlong(points, end, -1);
  return points;
}

export function wallPlanPoint({ start, direction: [dx, dy] }, [along, across]) {
  return [start[0] + dx * along - dy * across, start[1] + dy * along + dx * across];
}

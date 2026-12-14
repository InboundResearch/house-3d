export function insidePolygon([x, y], points) {
  let inside = false;
  for (let i = 0, j = points.length - 1; i < points.length; j = i++) {
    const [ax, ay] = points[i], [bx, by] = points[j];
    if ((ay > y) !== (by > y) && x < ax + (bx - ax) * (y - ay) / (by - ay)) inside = !inside;
  }
  return inside;
}

function sameStairwell(stair, above) {
  const distance = Math.hypot(Number(stair.x) - Number(above.x), Number(stair.y) - Number(above.y));
  return distance < Math.min(stair.width, stair.depth, above.width, above.depth) / 2;
}

function hasFloorAcrossStair(stair, rooms, floorThickness) {
  const x = Number(stair.x), y = Number(stair.y);
  const covers = point => rooms.some(room => insidePolygon(point, room.points)
    && !room.holes?.some(hole => insidePolygon(point, hole)));
  if (covers([x, y])) return false;

  // Some openings are formed by the edges of several rooms. A floor on
  // both sides of either stair axis distinguishes them from exterior stairs.
  const angle = Number(stair.angle ?? 0);
  const cos = Math.cos(angle), sin = Math.sin(angle);
  const width = Number(stair.width) / 2 + floorThickness;
  const depth = Number(stair.depth) / 2 + floorThickness;
  return [[width * cos, width * sin], [-depth * sin, depth * cos]].some(([dx, dy]) =>
    covers([x - dx, y - dy]) && covers([x + dx, y + dy]));
}

export function withIncomingStairs(scene, configuredStairs = {}) {
  const staircases = scene.furniture.filter(item => item.staircaseCutOutShape);
  const incoming = [];
  for (const level of scene.levels) {
    const height = Number(level.elevation);
    const lowerHeight = Math.max(...scene.levels.map(item => Number(item.elevation)).filter(value => value < height));
    const lowerIds = new Set(scene.levels.filter(item => Number(item.elevation) === lowerHeight).map(item => item.id));
    if (!lowerIds.size) continue;
    const above = staircases.filter(item => item.level === level.id);
    const rooms = scene.rooms.filter(room => room.level === level.id && room.floorVisible !== 'false'
      && room.floorVisible !== false && room.points.length >= 3);
    const holes = rooms.flatMap(room => room.holes ?? []);
    const floorThickness = Number(level.floorThickness ?? 0);
    for (const stair of staircases) {
      if (!lowerIds.has(stair.level)) continue;
      const elevation = lowerHeight + Number(stair.elevation ?? 0) - height;
      if (elevation >= 0 || elevation + Number(stair.height) < -floorThickness) continue;
      // Match a stacked staircase or an explicitly drawn floor opening. This
      // excludes unrelated stairs outside the building and below solid rooms.
      const center = [Number(stair.x), Number(stair.y)];
      if (configuredStairs[level.id]?.includes(stair.id)
          || above.some(item => sameStairwell(stair, item)) || holes.some(hole => insidePolygon(center, hole))
          || hasFloorAcrossStair(stair, rooms, floorThickness)) {
        incoming.push({ ...stair, level: level.id, elevation, incomingStair: true });
      }
    }
  }
  return { ...scene, furniture: [...scene.furniture, ...incoming] };
}

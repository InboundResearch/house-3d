import polygonClipping from 'polygon-clipping';
import { insidePolygon } from '../src/stairs.js';

export function stairFootprint(stair, padding = 0) {
  const halfWidth = Number(stair.width) / 2 + padding;
  const halfDepth = Number(stair.depth) / 2 + padding;
  const angle = Number(stair.angle ?? 0);
  const cos = Math.cos(angle), sin = Math.sin(angle);
  return [[-halfWidth, -halfDepth], [halfWidth, -halfDepth], [halfWidth, halfDepth], [-halfWidth, halfDepth]]
    .map(([x, z]) => [Number(stair.x) + x * cos - z * sin, Number(stair.y) + x * sin + z * cos]);
}

export function stairsBetween(scene, lower, upperElevation) {
  return scene.furniture.filter(item => item.level === lower.id && item.staircaseCutOutShape
    && Number(lower.elevation) + Number(item.elevation ?? 0) + Number(item.height) >= upperElevation);
}

function visibleFloors(rooms) {
  return rooms.filter(room => room.floorVisible !== 'false' && room.floorVisible !== false
    && room.points.length >= 3);
}

export function stackedCeilings(scene, floorIds, additionalStairRooms = {}) {
  const levels = new Map(scene.levels.map(level => [level.id, level]));
  const rooms = Object.fromEntries(floorIds.map(id => [id, scene.rooms.filter(room => room.level === id)]));
  const overrides = {};
  const floorSlabs = {};
  const stairSlabOpenings = {};
  const stairLandingElevations = {};
  for (let i = 1; i < floorIds.length; i++) {
    const lower = levels.get(floorIds[i - 1]), upper = levels.get(floorIds[i]);
    const upperRooms = visibleFloors(rooms[upper.id]);
    if (!upperRooms.length) continue;
    const floors = polygonClipping.union(...upperRooms.map(room => [room.points, ...(room.holes ?? [])]));
    floorSlabs[upper.id] = upperRooms.some(room => room.floorShapes)
      ? polygonClipping.union(...upperRooms.map(room => room.floorShapes ?? [[room.points, ...(room.holes ?? [])]]))
      : floors;
    const stairs = stairsBetween(scene, lower, Number(upper.elevation));
    if (!stairs.length) continue;
    const openings = stairs.map(stair => {
      const center = [Number(stair.x), Number(stair.y)];
      let stairRooms = rooms[lower.id].filter(room => insidePolygon(center, room.points));
      if (!stairRooms.length) {
        // A landing can straddle the narrow gap between two room outlines.
        const [x, y] = center;
        const reach = Math.min(Number(stair.width), Number(stair.depth)) / 20;
        const nearby = [[x - reach, y], [x + reach, y], [x, y - reach], [x, y + reach]];
        stairRooms = rooms[lower.id].filter(room => nearby.some(point => insidePolygon(point, room.points)));
      }
      return { stair, stairRooms, shapes: polygonClipping.difference([stairFootprint(stair)], floors) };
    }).filter(opening => opening.shapes.length);
    if (!openings.length) continue;
    const adjoiningStairs = [];
    for (const { stair } of openings) {
      // Recognize a landing even when its edge just touches the stair bounds.
      const contact = polygonClipping.intersection([stairFootprint(stair, 1)], floorSlabs[upper.id]);
      if (contact.length) {
        stairLandingElevations[stair.id] = Number(upper.elevation) / 100;
        adjoiningStairs.push(stairFootprint(stair));
      }
    }
    if (adjoiningStairs.length) {
      stairSlabOpenings[upper.id] = adjoiningStairs;
    }
    overrides[lower.id] = rooms[lower.id].map(room => {
      if (room.ceilingVisible === 'false' || room.ceilingVisible === false || room.points.length < 3) return null;
      // Keep adjacent ceilings unless the saved stair also opens into an
      // explicitly listed room, such as a garage with a sloped enclosure.
      const cutouts = openings.filter(({ stair, stairRooms }) =>
        stairRooms.includes(room) || additionalStairRooms[stair.id]?.includes(room.id))
        .flatMap(opening => opening.shapes);
      if (!cutouts.length) return null;
      return polygonClipping.difference(room.ceilingShapes ?? [room.points], cutouts);
    });
  }
  return { ceilings: overrides, floorSlabs, stairSlabOpenings, stairLandingElevations };
}

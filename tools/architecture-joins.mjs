import polygonClipping from 'polygon-clipping';
import { wallCells } from '../src/geometry.js';
import { ARCHITECTURAL_JOIN_DISTANCE, sliceWallFootprint, wallFootprints, wallPlanPoint } from '../src/wall-footprints.js';
import { stairFootprint, stairsBetween } from './stacked-ceilings.mjs';

// Sweet Home's plan coordinates are centimetres. Allow a small overlap into
// solid walls so the join remains closed after Float32 packing and ray offsets.
const WALL_OVERLAP = .3;

function edges(ring, room, overlap = 0) {
  const signedArea = ring.reduce((sum, [x, y], index) => {
    const next = ring[(index + 1) % ring.length];
    return sum + x * next[1] - y * next[0];
  }, 0);
  const points = signedArea < 0 ? [...ring].reverse() : ring;
  return points.flatMap((start, index) => {
    const end = points[(index + 1) % points.length];
    const length = Math.hypot(end[0] - start[0], end[1] - start[1]);
    if (length < .01) return [];
    const tangent = [(end[0] - start[0]) / length, (end[1] - start[1]) / length];
    return [{ start, end, length, tangent, room, overlap }];
  });
}

function bridgesFrom({ start, length, tangent: [dx, dy], room }, candidates) {
  const project = ([x, y]) => [(x - start[0]) * dx + (y - start[1]) * dy,
    (x - start[0]) * dy - (y - start[1]) * dx];
  const world = (along, across) => [start[0] + along * dx + across * dy, start[1] + along * dy - across * dx];
  const bridges = [];
  for (const other of candidates) {
    // Each room-to-room join belongs to one surface, avoiding coplanar
    // overlapping patches. Both outlines must face the gap.
    if (other.room != null && room >= other.room) continue;
    if (dx * other.tangent[0] + dy * other.tangent[1] > -.999) continue;
    const [end, endGap] = project(other.start);
    const [begin, beginGap] = project(other.end);
    let from = Math.max(0, begin), to = Math.min(length, end);
    if (to - from < .01) continue;
    const slope = (endGap - beginGap) / (end - begin);
    const gap = at => beginGap + (at - begin) * slope;
    if (Math.abs(slope) > 1e-8) {
      const limits = [begin + (.001 - beginGap) / slope, begin + (ARCHITECTURAL_JOIN_DISTANCE - beginGap) / slope];
      from = Math.max(from, Math.min(...limits));
      to = Math.min(to, Math.max(...limits));
    } else if (gap(from) < .001 || gap(from) > ARCHITECTURAL_JOIN_DISTANCE) continue;
    if (to - from < .01) continue;
    const patch = [world(from, -.1), world(to, -.1),
      world(to, gap(to) + other.overlap), world(from, gap(from) + other.overlap)];
    bridges.push([patch]);
  }
  return bridges;
}

function wallEdgesAt(wallParts, height) {
  return wallParts.flatMap(({ footprint, cells }) => cells.flatMap(cell => {
    const [start, end, startHeight, endHeight] = [cell.start, cell.end, cell.topStart, cell.topEnd];
    if (cell.low >= height || Math.max(startHeight, endHeight) < height) return [];
    const cut = startHeight === endHeight ? start :
      start + (end - start) * (height - startHeight) / (endHeight - startHeight);
    const outline = sliceWallFootprint(footprint, startHeight >= height ? start : cut, endHeight >= height ? end : cut);
    return edges(outline.map(point => wallPlanPoint(footprint, point)), null, WALL_OVERLAP);
  }));
}

function joinPlane(rooms, wallEdges, keepOpen, holesFor) {
  const roomEdges = rooms.flatMap(({ room, index }) => edges(room.points, index));
  const candidates = [...wallEdges, ...roomEdges];
  const patches = new Map();
  for (const edge of roomEdges) {
    const strips = bridgesFrom(edge, candidates);
    if (!strips.length) continue;
    if (!patches.has(edge.room)) patches.set(edge.room, []);
    patches.get(edge.room).push(...strips);
  }
  return new Map(rooms.flatMap(({ room, index }) => {
    const strips = patches.get(index);
    if (!strips) return [];
    const additions = polygonClipping.union(...strips);
    const safe = keepOpen.length ? polygonClipping.difference(additions, ...keepOpen) : additions;
    return safe.length ? [[index, polygonClipping.union([room.points, ...holesFor(room)], safe)]] : [];
  }));
}

export function withJoinedRoomSurfaces(scene, floorIds) {
  const rooms = scene.rooms.slice();
  let wallsAtLowerCeiling = [];
  for (const [i, id] of floorIds.entries()) {
    const level = scene.levels.find(level => level.id === id);
    const lower = scene.levels.find(level => level.id === floorIds[i - 1]);
    const roomsHere = scene.rooms.flatMap((room, index) =>
      room.level === id && room.points.length >= 3 ? [{ room, index }] : []);
    const openings = scene.furniture.filter(item => item.level === id && item.kind === 'doorOrWindow')
      .map(item => item.wallOpening ?? item);
    const wallParts = wallFootprints(scene.walls.filter(wall => wall.level === id)).map(footprint => {
      const height = Number(footprint.wall.height ?? level.height);
      const endHeight = Number(footprint.wall.heightAtEnd ?? height);
      return { footprint, cells: wallCells(footprint.wall, openings, height, endHeight).cells };
    });
    const floors = roomsHere.filter(({ room }) => room.floorVisible !== 'false' && room.floorVisible !== false);
    const ceilings = roomsHere.filter(({ room }) => room.ceilingVisible !== 'false' && room.ceilingVisible !== false);
    const stairOpenings = lower ? stairsBetween(scene, lower, Number(level.elevation)).map(stair => [stairFootprint(stair)]) : [];
    const floorOpenings = [...stairOpenings, ...floors.flatMap(({ room }) => (room.holes ?? []).map(hole => [hole]))];
    const wallsAtFloor = wallEdgesAt(wallParts, .05);
    // A slab edge may meet a supporting wall below even where the upper
    // storey steps back. Join only close, overlapping sections.
    const floorJoins = joinPlane(floors, [...wallsAtFloor, ...wallsAtLowerCeiling], floorOpenings, room => room.holes ?? []);
    wallsAtLowerCeiling = wallEdgesAt(wallParts, Number(level.height) - .001);
    const ceilingJoins = joinPlane(ceilings, wallsAtLowerCeiling, [], () => []);
    for (const { room, index } of roomsHere) {
      const floorShapes = floorJoins.get(index);
      const ceilingShapes = ceilingJoins.get(index);
      if (floorShapes || ceilingShapes) rooms[index] = { ...room, floorShapes, ceilingShapes };
    }
  }
  return { ...scene, rooms };
}

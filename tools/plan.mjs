import { wallCells } from '../src/geometry.js';
import { sliceWallFootprint, wallFootprints, wallPlanPoint } from '../src/wall-footprints.js';
import { resolveFloorLights } from '../src/lighting.js';

const metres = value => Number(value) / 100;
const point = ([x, y]) => [metres(x), metres(y)];
const rounded = number => Math.round(number * 1000) / 1000;

export function buildPlan(scene, bindings) {
  const floors = [];
  for (const level of scene.levels) {
    const items = scene.furniture.filter(item => item.level === level.id);
    const walls = scene.walls.filter(wall => wall.level === level.id);
    const rooms = scene.rooms.filter(room => room.level === level.id && room.floorVisible !== 'false');
    if (!items.length && !walls.length && !rooms.length) continue;
    const openings = items.filter(item => item.kind === 'doorOrWindow');
    const wallPolygons = wallFootprints(walls).flatMap(footprint => {
      const wall = footprint.wall;
      const height = Number(wall.height ?? level.height);
      const cut = Math.min(90, height / 2);
      const { cells } = wallCells(wall, openings, height, Number(wall.heightAtEnd ?? height), cut);
      // Cut above door thresholds and below high window sills.
      return cells.filter(cell => cell.low <= cut && cell.high > cut && (cell.topStart + cell.topEnd) / 2 > cut)
        .map(cell => sliceWallFootprint(footprint, cell.start, cell.end)
          .map(vertex => point(wallPlanPoint(footprint, vertex)).map(rounded)))
        .filter(points => points.length >= 3);
    });
    const furniture = items.filter(item => item.kind === 'pieceOfFurniture' && !item.presence
      && Number(item.elevation ?? 0) < 15 && Number(item.height) >= 32
      && Number(item.width) >= 42 && Number(item.depth) >= 38).map(item => [
      metres(item.x), metres(item.y), metres(item.widthInPlan ?? item.width),
      metres(item.depthInPlan ?? item.depth), Number(item.angle ?? 0),
    ]);
    const doors = (bindings.door_poses ?? []).flatMap(binding => {
      const door = openings.find(item => item.id === binding.model_door_id);
      if (!door) return [];
      const angle = Number(door.angle ?? 0);
      const offset = [Math.cos(angle) * Number(door.width) / 2, Math.sin(angle) * Number(door.width) / 2];
      const center = [Number(door.x), Number(door.y)];
      const ends = [-1, 1].map(side => point(center.map((value, axis) => value + side * offset[axis])).map(rounded));
      return [{ entityId: binding.entity_id, ends }];
    });
    const liveFurniture = items.filter(item => item.presence).map(item => ({
      itemId: item.id, center: point([item.x, item.y]), symbol: item.planSymbol,
      width: metres(item.width), depth: metres(item.depth), angle: Number(item.angle ?? 0),
    }));
    floors.push({
      id: level.id, name: level.name,
      rooms: rooms.map(room => ({
        points: room.points.map(point), holes: (room.holes ?? []).map(hole => hole.map(point)),
      })),
      walls: wallPolygons, furniture, doors,
      ...(liveFurniture.length ? { liveFurniture } : {}),
      lights: resolveFloorLights(scene, bindings, level.id).map(({ binding, positions, powers, colorTemperatures }) => {
        const markers = new Map();
        positions.forEach(([x, , y], index) => {
          const point = [rounded(x), rounded(y)];
          const key = point.join(',');
          const power = powers[index];
          // Fixtures stacked over one stairwell share a single plan marker.
          if (!markers.has(key) || markers.get(key).power < power) {
            markers.set(key, { point, power, kelvin: colorTemperatures?.[index] ?? null });
          }
        });
        const markersOnFloor = [...markers.values()];
        const light = { entityId: binding.entity_id, positions: markersOnFloor.map(marker => marker.point),
          powers: markersOnFloor.map(marker => marker.power) };
        if (markersOnFloor.some(marker => marker.kelvin != null)) {
          light.colorTemperatures = markersOnFloor.map(marker => marker.kelvin);
        }
        return light;
      }),
    });
  }
  return { floors };
}

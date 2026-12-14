import { insidePolygon } from '../src/stairs.js';

const metres = value => Number(value) / 100;
const metresPoint = point => point.map(metres);
const rounded = value => Math.round(value * 1e5) / 1e5;

export function buildSkylightWindows(scene) {
  const guides = {};
  for (const level of scene.levels) {
    const bottom = metres(level.elevation);
    // Open porches and balconies already see broad regions of the sky.
    const rooms = scene.rooms.filter(room => room.level === level.id
        && String(room.ceilingVisible) !== 'false' && String(room.floorVisible) !== 'false')
      .map(room => ({ points: room.points.map(metresPoint), holes: room.holes?.map(hole => hole.map(metresPoint)) }));
    const points = rooms.flatMap(room => room.points);
    if (!points.length) continue;
    const windows = scene.furniture.flatMap(item => {
      const model = scene.models[item.model];
      if (item.level !== level.id || item.kind !== 'doorOrWindow'
          || !(model?.glassMaterials?.length || model?.paneFaces?.length)) return [];
      const width = metres(item.width), height = metres(item.height);
      const angle = Number(item.angle ?? 0);
      const center = [metres(item.x), bottom + metres(item.elevation ?? 0) + height / 2, metres(item.y)];
      if (!(width > 0 && height > 0) || ![...center, width, height, angle].every(Number.isFinite)) return [];
      return [[...center, width / 2, Math.cos(angle), Math.sin(angle), height / 2]];
    });
    if (!windows.length) continue;

    const x = points.map(point => point[0]), z = points.map(point => point[1]);
    const origin = [Math.min(...x), Math.min(...z)];
    const spans = [Math.max(...x) - origin[0], Math.max(...z) - origin[1]];
    const cellSize = Math.max(.25, Math.max(...spans) / 96);
    const [columns, rows] = spans.map(span => Math.max(1, Math.ceil(span / cellSize)));
    const cells = [];
    for (let row = 0; row < rows; row++) for (let column = 0; column < columns; column++) {
      const px = origin[0] + (column + .5) * cellSize, pz = origin[1] + (row + .5) * cellSize;
      const point = [px, pz];
      const inside = rooms.some(room => insidePolygon(point, room.points)
        && !room.holes?.some(hole => insidePolygon(point, hole)));
      const nearest = inside ? windows.map(([wx, , wz, halfWidth, , , halfHeight], index) => ({
        index: index + 1, score: halfWidth * halfHeight / (1 + (wx - px) ** 2 + (wz - pz) ** 2),
      })).sort((a, b) => b.score - a.score).slice(0, 4) : [];
      cells.push(...nearest.map(window => window.index), ...Array(4 - nearest.length).fill(0));
    }
    guides[level.id] = {
      bounds: [...origin, 1 / cellSize, bottom].map(rounded), top: rounded(bottom + metres(level.height)),
      columns, rows, cells, windows: windows.map(window => [...window.map(rounded), 0]),
    };
  }
  return guides;
}

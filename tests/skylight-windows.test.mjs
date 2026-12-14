import test from 'node:test';
import assert from 'node:assert/strict';
import { buildSkylightWindows } from '../tools/skylight-windows.mjs';

test('Skylight guides use the floor’s glazed openings and skip holes and uncovered rooms', () => {
  const first = { id: 'first', elevation: 250, height: 300 };
  const second = { id: 'second', elevation: 560, height: 300 };
  const window = { kind: 'doorOrWindow', level: first.id, model: 'glass', x: 250, y: 0,
    elevation: 100, width: 100, height: 140, angle: Math.PI / 2 };
  const scene = {
    levels: [first, second], models: { glass: { paneFaces: [0] }, solid: {} },
    furniture: [window, { ...window, model: 'solid' }, { ...window, kind: 'pieceOfFurniture' },
      { ...window, level: second.id }],
    rooms: [{ level: first.id, points: [[0, 0], [300, 0], [300, 300], [0, 300]],
      holes: [[[100, 100], [200, 100], [200, 200], [100, 200]]] },
    { level: first.id, ceilingVisible: 'false', points: [[300, 0], [500, 0], [500, 300], [300, 300]] }],
  };
  const guides = buildSkylightWindows(scene);
  assert.deepEqual(Object.keys(guides), [first.id]);
  const guide = guides[first.id];
  assert.deepEqual(guide.windows, [[2.5, 4.2, 0, .5, 0, 1, .7, 0]]);
  assert.equal(guide.bounds[3], 2.5);
  assert.equal(guide.top, 5.5);
  assert.equal(guide.columns, 12);
  assert.deepEqual(guide.cells.slice(0, 4), [1, 0, 0, 0]);
  const hole = 4 * (6 + guide.columns * 6);
  assert.deepEqual(guide.cells.slice(hole, hole + 4), [0, 0, 0, 0]);
});

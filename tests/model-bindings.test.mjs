import assert from 'node:assert/strict';
import { test } from 'node:test';
import { withoutExcludedFurniture } from '../tools/model-bindings.mjs';

test('Bindings omit hidden items while retaining visible and unknown IDs for validation', () => {
  const retained = { model_light_id: 'upper-light' };
  const bindings = {
    lights: [
      { model_light_id: 'hidden-light' },
      { sources: [{ model_light_id: 'hidden-light' }, retained] },
      { model_light_id: 'unknown' },
    ],
    door_poses: [{ model_door_id: 'hidden-door' }, { model_door_id: 'upper-door' }],
    shade_covers: [
      { model_item_id: 'hidden-shade', window_item_id: 'hidden-window' },
      { model_item_id: 'upper-shade', window_item_id: 'upper-window' },
    ],
  };
  assert.equal(withoutExcludedFurniture(bindings, ['another-item']), bindings);
  const filtered = withoutExcludedFurniture(bindings, ['hidden-light', 'hidden-door', 'hidden-window']);
  assert.deepEqual(filtered.lights, [{ sources: [retained] }, bindings.lights[2]]);
  assert.deepEqual(filtered.door_poses, [bindings.door_poses[1]]);
  assert.deepEqual(filtered.shade_covers, [bindings.shade_covers[1]]);
});

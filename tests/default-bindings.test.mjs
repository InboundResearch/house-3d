import { test } from 'node:test';
import assert from 'node:assert/strict';
import { defaultBindings } from '../tools/default-bindings.mjs';
import { previewDaylight, previewState } from '../src/preview-state.js';
import { daylightState } from '../src/daylight.js';
import { lightState, resolveFloorLights } from '../src/lighting.js';

test('Fresh model defaults use IDs, modeled power, and per-fixture temperature without HA', () => {
  const scene = { levels: [{ id: 'empty', elevation: '-300' }, { id: 'ground', elevation: '0', height: '260' }],
    rooms: [{ level: 'ground' }], walls: [], furniture: [], lights: [
      { id: 'a', name: 'Lamp', level: 'ground', power: '.5', color_temperature_kelvin: 2800 },
      { id: 'b', name: 'Lamp', level: 'ground', power: '0' },
      { id: 'c', level: 'ground' },
    ] };
  const bindings = defaultBindings(scene, 'New house');
  assert.equal(bindings.title, 'New house');
  assert.equal(bindings.default_level, 'ground');
  const state = previewState(bindings, new URL('http://localhost:8767/preview/id/media/'));
  const lights = resolveFloorLights(scene, bindings, 'ground');
  assert.equal(lights.length, 3);
  assert.deepEqual(lights.map(light => light.powers[0]), [5, 0, 10]);
  assert.deepEqual(lights[0].colorTemperatures, [2800]);
  assert.equal(new Set(bindings.lights.map(light => light.entity_id)).size, 3);
  for (const binding of bindings.lights) assert.equal(lightState(state.states[binding.entity_id], binding).brightness, 1);
  assert.equal(state.config.latitude, undefined);
});

test('Fixed daylight covers daylight and dusk through night without a location', () => {
  const sunny = previewDaylight(), cloudy = previewDaylight('cloudy'), night = previewDaylight('night');
  assert.deepEqual(sunny.sun, cloudy.sun);
  assert.equal(cloudy.weather.attributes.cloud_coverage, 100);
  assert.ok(sunny.sun.attributes.elevation > 0);
  assert.ok(night.sun.attributes.elevation < -10);
  const dusk = previewDaylight('dusk');
  const twilight = daylightState(dusk.sun, dusk.weather, 0, dusk.renderEV);
  assert.equal(twilight.sunPower, 0);
  assert.ok(twilight.skyPower > 0 && twilight.skyPower < 3);
});

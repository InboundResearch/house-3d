import { test } from 'node:test';
import assert from 'node:assert/strict';
import { daylightChanged, daylightState } from '../src/daylight.js';
import { FULL_MODELED_LIGHT_POWER, LUX_PER_LIGHT_UNIT } from '../src/lighting.js';
import { localDate, previewSun, solarPosition } from '../src/solar-preview.js';

const location = { latitude: 39.29, longitude: -76.61, timeZone: 'America/New_York' };
const winter = { ...location, date: '2026-11-23' };

test('Sunny and cloudy 2 PM use the same house-local sun position and different skies', () => {
  const sunny = previewSun({ ...winter, mode: 'sunny' });
  const cloudy = previewSun({ ...winter, mode: 'cloudy' });
  assert.equal(sunny.localTime, '2:00 PM');
  assert.deepEqual(sunny.sun, cloudy.sun);
  assert.deepEqual(sunny.sun.attributes, solarPosition(new Date('2026-11-23T19:00:00Z'), 39.29, -76.61));
  const clear = daylightState(sunny.sun, sunny.weather, 180);
  const overcast = daylightState(cloudy.sun, cloudy.weather, 180);
  assert.ok(Math.abs(FULL_MODELED_LIGHT_POWER * LUX_PER_LIGHT_UNIT - 1600 / (4 * Math.PI)) < 1e-9);
  assert.equal(clear.autoExposure, overcast.autoExposure);
  assert.ok(clear.sunLux > 55000 && clear.sunLux < 75000);
  assert.ok(overcast.skyLux > 9000 && overcast.skyLux < 12000);
  assert.equal(overcast.sunPower, 0);
  assert.equal(clear.sunPower, clear.sunLux / LUX_PER_LIGHT_UNIT);
  assert.equal(clear.skyPower, clear.skyLux / LUX_PER_LIGHT_UNIT);
  assert.ok(clear.sunLux * clear.direction[1] + clear.skyLux > 3 * overcast.skyLux);
  assert.ok(daylightChanged(clear, overcast));
  assert.equal(daylightChanged(clear, { ...clear, skyPower: clear.skyPower * 1.001 }), false);
});

test('Daylight render EV scales the sun, sky and meter without changing outdoor lux', () => {
  const sunny = previewSun({ ...winter, mode: 'sunny' });
  const cloudy = previewSun({ ...winter, mode: 'cloudy' });
  const original = daylightState(sunny.sun, sunny.weather, 7.4);
  const adjusted = daylightState(sunny.sun, sunny.weather, 7.4, -4);
  const overcast = daylightState(cloudy.sun, cloudy.weather, 7.4, -4);
  assert.equal(adjusted.sunLux, original.sunLux);
  assert.equal(adjusted.skyLux, original.skyLux);
  assert.equal(adjusted.sunPower, original.sunPower / 16);
  assert.equal(adjusted.skyPower, original.skyPower / 16);
  assert.equal(adjusted.autoExposure, original.autoExposure + 4);
  assert.equal(adjusted.autoExposure, overcast.autoExposure);
  assert.equal(overcast.sunPower, 0);
  const night = daylightState({ attributes: { elevation: -12, azimuth: 270 } }, cloudy.weather, 7.4, -4);
  assert.equal(night.autoExposure, 0);
});

test('The sunrise preset uses low morning sun and the current house date', () => {
  const preview = previewSun({ ...winter, mode: 'sunrise' });
  assert.ok(preview.sun.attributes.elevation >= 4 && preview.sun.attributes.elevation < 4.3);
  assert.ok(preview.sun.attributes.azimuth > 90 && preview.sun.attributes.azimuth < 135);
  assert.match(preview.localTime, /AM$/);
  assert.equal(localDate(location.timeZone, new Date('2026-11-23T02:30:00Z')), '2026-11-22');
});

test('The 10 PM preset uses the house clock and the indoor exposure reference', () => {
  for (const [date, utc] of [['2026-11-23', '2026-11-24T03:00:00Z'], ['2026-06-21', '2026-06-22T02:00:00Z']]) {
    const preview = previewSun({ ...location, date, mode: 'night' });
    assert.equal(preview.localTime, '10:00 PM');
    assert.deepEqual(preview.sun.attributes, solarPosition(new Date(utc), location.latitude, location.longitude));
    const lighting = daylightState(preview.sun, preview.weather);
    assert.equal(lighting.sunPower, 0);
    assert.equal(lighting.skyPower, 0);
    assert.equal(lighting.autoExposure, 0);
  }
});

test('Custom time honors summer clock changes and preserves the selected sky', () => {
  const preview = previewSun({ ...location, mode: 'custom', date: '2026-06-21', time: '16:30', cloud: 50 });
  assert.equal(preview.localTime, '4:30 PM');
  assert.deepEqual(preview.sun.attributes, solarPosition(new Date('2026-06-21T20:30:00Z'), 39.29, -76.61));
  assert.equal(preview.weather.attributes.cloud_coverage, 50);
});

test('Twilight has diffuse light only, and night uses the indoor exposure reference', () => {
  const weather = { state: 'clear-night' };
  const sun = elevation => ({ attributes: { elevation, azimuth: 90 } });
  const twilight = daylightState(sun(-4), weather);
  const night = daylightState(sun(-12), weather);
  const unknown = daylightState(undefined, weather);
  assert.equal(twilight.sunLux, 0);
  assert.ok(daylightState(sun(1.5), { state: 'sunny' }).sunLux > 0);
  assert.ok(twilight.skyLux > 0);
  for (const state of [night, unknown]) {
    assert.equal(state.sunLux, 0);
    assert.equal(state.skyLux, 0);
    assert.equal(state.autoExposure, 0);
  }
});

test('A site horizon holds a clear beam near sunset in its compass sector', () => {
  const west = { azimuth_range: [225, 310], elevation: 0, low_sun_optical_depth: .14 };
  const daylight = (elevation, azimuth, horizon, cloud = 0) =>
    daylightState({ attributes: { elevation, azimuth } }, { attributes: { cloud_coverage: cloud } },
      171, -7, -9, horizon);
  const sunset = daylight(1.41, 240.53, west);
  const original = daylight(1.41, 240.53);
  assert.ok(sunset.sunLux > 3500 && sunset.sunLux < 4500);
  assert.deepEqual(sunset.direction, original.direction);
  assert.equal(sunset.skyLux, original.skyLux);
  assert.equal(daylight(0, 240.53, west).sunLux, 0);
  assert.ok(daylight(.25, 240.53, west).sunLux < daylight(.5, 240.53, west).sunLux);
  assert.equal(daylight(1.41, 240.53, west, 100).sunLux, 0);
  assert.equal(daylight(1.41, 240.53, { ...west, elevation: 2 }).sunLux, 0);
  assert.deepEqual(daylight(1.41, 120, west), daylight(1.41, 120));
  assert.deepEqual(daylight(7, 240.53, west), daylight(7, 240.53));
  for (let elevation = .125; elevation <= 7; elevation += .125) {
    assert.ok(daylight(elevation, 240.53, west).sunLux > daylight(elevation - .125, 240.53, west).sunLux);
  }
});

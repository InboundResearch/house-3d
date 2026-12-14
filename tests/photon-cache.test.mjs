import assert from 'node:assert/strict';
import { test } from 'node:test';
import { Color, DataUtils } from 'three';
import { gunzipSync } from 'node:zlib';
import { buildPhotonMap } from '../tools/photon-map.mjs';
import { withDoorPoses } from '../src/door-pose.js';
import { CONDITIONAL_PHOTON_RECORD_BYTES, PHOTON_RECORD_BYTES, PHOTON_SURFACE_BITS, MAX_PHOTON_SURFACES, photonKey } from '../src/photon-grid.js';
import { PhotonCache } from '../src/photon-cache.js';

function readFlux(cache, key) {
  const slot = cache.findSlot(key);
  return slot < 0 ? [0, 0, 0] : [...cache.merged.slice(slot * 4, slot * 4 + 3)];
}

test('A shared grid cell keeps receiving surfaces, lamp colors and power independent', () => {
  const layout = { size: [1, 1, 1], counts: [1, 1], recordSize: PHOTON_RECORD_BYTES,
    surfaceBits: PHOTON_SURFACE_BITS };
  const buffer = new ArrayBuffer(2 * PHOTON_RECORD_BYTES);
  const records = new DataView(buffer);
  const first = photonKey(0, 1), second = photonKey(0, 2);
  records.setUint32(0, first, true);
  records.setUint16(4, DataUtils.toHalfFloat(.5), true);
  records.setUint16(6, DataUtils.toHalfFloat(2), true);
  records.setUint32(PHOTON_RECORD_BYTES, second, true);
  records.setUint16(PHOTON_RECORD_BYTES + 8, DataUtils.toHalfFloat(3), true);
  const cache = new PhotonCache(layout, buffer);
  const red = { color: new Color(1, 0, 0), power: 2 };
  const blue = { color: new Color(0, 0, 1), power: 3 };
  cache.update([red, blue]);
  assert.deepEqual(readFlux(cache, first), [1, 0, 0]);
  assert.deepEqual(readFlux(cache, second), [0, 0, 9]);
  cache.update([{ color: new Color(0, 1, 0), power: .5 }, { ...blue, power: 0 }]);
  assert.deepEqual(readFlux(cache, first), [0, 1, 0]);
  assert.deepEqual(readFlux(cache, second), [0, 0, 0]);
  cache.update([{ ...red, power: 0 }, { ...blue, power: 0 }]);
  assert.ok(cache.pixels.every(value => value === 0));
  cache.dispose();
});

function makeCache(layout) {
  const bytes = gunzipSync(layout.asset);
  return new PhotonCache(layout, bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.byteLength));
}

test('Adjacent ceilings sharing cells are isolated by a closed door and lit through its opening', () => {
  const level = { id: 'ground', elevation: 0, height: 250 };
  const room = (left, right) => ({
    level: level.id, points: [[left, 4], [right, 4], [right, 296], [left, 296]],
  });
  const wall = ([xStart, yStart, xEnd, yEnd]) => ({
    level: level.id, xStart, yStart, xEnd, yEnd, height: 250, thickness: 8,
  });
  const leaf = { id: 'door', kind: 'doorOrWindow', model: 'leaf', level: level.id, angle: Math.PI / 2,
    x: 155, y: 150, width: 100, depth: 8, height: 200 };
  const scene = { levels: [level], lights: [], furniture: [leaf], models: { leaf: { proxy: true } },
    rooms: [room(4, 151), room(159, 296)],
    walls: [[0, 0, 300, 0], [300, 0, 300, 300], [300, 300, 0, 300],
      [0, 300, 0, 0], [155, 0, 155, 300]].map(wall) };
  const doors = [{ itemId: leaf.id, levelId: level.id, open: { y: -100 } }];
  const bindings = { lights: [{ level: level.id, position: [1.2, 2.1, 1.5] }] };
  const cache = makeCache(buildPhotonMap(scene, bindings, { doors }));
  const lights = [{ color: new Color(1, 1, 1), power: 1 }];
  const ceilingCells = receiver => [...cache.keys].filter(key =>
    (key & MAX_PHOTON_SURFACES) === receiver
      && Math.floor((key >>> PHOTON_SURFACE_BITS) / (cache.layout.size[0] * cache.layout.size[1])) % 6 === 3);
  const leftCells = new Set(ceilingCells(2).map(key => key >>> PHOTON_SURFACE_BITS));
  const adjacent = ceilingCells(4);
  assert.ok(adjacent.some(key => leftCells.has(key >>> PHOTON_SURFACE_BITS)), 'Ceilings share spatial cells');
  cache.update(lights, 0);
  assert.ok(adjacent.every(key => readFlux(cache, key)[0] === 0), 'Closed partition blocks every photon');
  cache.update(lights, 1);
  assert.ok(adjacent.some(key => readFlux(cache, key)[0] > 0), 'Open doorway lets photons in');
  cache.dispose();
});

test('First-hit photons illuminate the ceiling through the bulb’s own housing', () => {
  const level = { id: 'test', elevation: 0, height: 250 };
  const lamp = { id: 'lamp', level: level.id, model: 'shade', x: 150, y: 150,
    width: 20, depth: 20, height: 20, elevation: 140, sources: [{ x: .5, y: .5, z: .5 }] };
  const scene = {
    levels: [level], lights: [lamp], furniture: [lamp], walls: [],
    rooms: [{ level: level.id, floorVisible: 'false', points: [[0, 0], [300, 0], [300, 300], [0, 300]] }],
    models: { shade: { proxy: true } },
  };
  const bindings = { lights: [{ model_light_id: lamp.id, shadow_radius: .2 }] };
  function ceilingFlux({ asset, size: [width, height], min, cellSize, recordSize }) {
    const ceilingY = Math.floor((level.height / 100 - .002 - min[1]) / cellSize);
    const entries = gunzipSync(asset);
    let flux = 0;
    for (let offset = 0; offset < entries.length; offset += recordSize) {
      const index = entries.readUInt32LE(offset) >>> PHOTON_SURFACE_BITS;
      const face = Math.floor(index / (width * height)) % 6;
      const y = Math.floor(index / width) % height;
      if (face === 3 && y === ceilingY) flux += DataUtils.fromHalfFloat(entries.readUInt16LE(offset + 4));
    }
    return flux;
  }
  const clear = buildPhotonMap(scene, bindings);
  const blocked = buildPhotonMap({ ...scene, furniture: [{ ...lamp, id: 'blocker' }] }, bindings);
  assert.ok(ceilingFlux(clear) > 10);
  assert.equal(ceilingFlux(blocked), 0, 'An unrelated opaque blocker traps the light');
});


test('Three photon reflections accumulate energy with each surface’s tint', () => {
  const level = { id: 'test', elevation: 0, height: 250 };
  const scene = {
    levels: [level], lights: [], furniture: [], walls: [], models: {},
    rooms: [{ level: level.id, floorColor: 'FF800000', points: [[0, 0], [600, 0], [600, 600], [0, 600]] }],
  };
  const bindings = { lights: [{ level: level.id, position: [3, 1.25, 3] }] };
  function channelTotals({ asset, recordSize }) {
    const entries = gunzipSync(asset);
    const totals = [0, 0, 0];
    for (let offset = 0; offset < entries.length; offset += recordSize) {
      for (let channel = 0; channel < 3; channel++) {
        totals[channel] += DataUtils.fromHalfFloat(entries.readUInt16LE(offset + 4 + 2 * channel));
      }
    }
    return totals;
  }
  const one = channelTotals(buildPhotonMap(scene, bindings, { diffuseBounces: 1 }));
  const two = channelTotals(buildPhotonMap(scene, bindings, { diffuseBounces: 2 }));
  const baked = buildPhotonMap(scene, bindings);
  const three = channelTotals(baked);
  assert.equal(baked.diffuseBounces, 3);
  assert.ok(one[0] < two[0] && two[0] < three[0]);
  // Further reflections have all hit the red floor and add only red.
  assert.deepEqual(three.slice(1), one.slice(1));
});

test('A shared photon bake matches separate bakes for every combination of two doors', () => {
  const level = { id: 'floor', elevation: 0, height: 250 };
  const furniture = [210, 390].map((x, index) => ({
    id: `door-${index}`, kind: 'doorOrWindow', model: 'leaf', level: level.id, angle: 0,
    x, y: 300, elevation: 0, width: 150, depth: 12, height: 220,
  }));
  const scene = { levels: [level], lights: [], furniture, walls: [], models: { leaf: { proxy: true } },
    rooms: [{ level: level.id, points: [[0, 0], [600, 0], [600, 600], [0, 600]] }] };
  const doors = furniture.map(item => ({ itemId: item.id, levelId: level.id, open: { angle: Math.PI / 2 } }));
  const bindings = { lights: [{ level: level.id, position: [3, 1.4, 2] }] };
  const light = [{ color: new Color(1, 1, 1), power: 1 }];
  const shared = makeCache(buildPhotonMap(scene, bindings, { doors }));
  for (let mask = 0; mask < 4; mask++) {
    const single = makeCache(buildPhotonMap(withDoorPoses(scene, doors, mask), bindings));
    assert.deepEqual(shared.layout.min, single.layout.min);
    assert.deepEqual(shared.layout.size, single.layout.size);
    shared.update(light, mask);
    single.update(light);
    const keys = new Set([...shared.keys, ...single.keys]);
    keys.delete(0);
    for (const key of keys) {
      const expected = readFlux(single, key);
      assert.ok(readFlux(shared, key).every((value, index) =>
        Math.abs(value - expected[index]) < 1e-5 + expected[index] * .001), `mask ${mask}, key ${key}`);
    }
    single.dispose();
  }
  shared.dispose();
});

test('One building cache keeps two disconnected rooms and their emitters isolated', () => {
  const level = { id: 'floor', elevation: 0, height: 250 };
  const rooms = [0, 650].map(x => ({
    level: level.id, ceilingVisible: 'true', points: [[x, 0], [x + 300, 0], [x + 300, 300], [x, 300]],
  }));
  const walls = rooms.flatMap(({ points }) => points.map(([xStart, yStart], index) => {
    const [xEnd, yEnd] = points[(index + 1) % points.length];
    return { level: level.id, xStart, yStart, xEnd, yEnd, thickness: 12, height: 250 };
  }));
  const scene = { levels: [level], rooms, walls, furniture: [], models: {}, lights: [] };
  const bindings = { lights: [1.5, 8].map(x => ({ level: level.id, position: [x, 1.2, 1.5] })) };
  const { asset, counts, recordSize, min, size, cellSize } = buildPhotonMap(scene, bindings);
  const records = gunzipSync(asset);
  assert.equal(counts.length, 2);
  assert(counts.every(count => count > 0));
  let offset = 0;
  for (const [emitter, count] of counts.entries()) {
    for (let record = 0; record < count; record++) {
      const cell = records.readUInt32LE(offset) >>> PHOTON_SURFACE_BITS;
      const x = min[0] + (cell % size[0] + .5) * cellSize;
      assert.equal(x > 4.75, emitter === 1, 'a photon crossed the sealed gap');
      offset += recordSize;
    }
  }
});

test('Baked sky follows door poses while lamp-only changes preserve uploaded irradiance', () => {
  const layout = { size: [1, 1, 1], counts: [1, 2], recordSize: CONDITIONAL_PHOTON_RECORD_BYTES,
    surfaceBits: PHOTON_SURFACE_BITS, hasSkylight: true };
  const buffer = new ArrayBuffer(3 * layout.recordSize);
  const records = new DataView(buffer);
  const key = photonKey(0, 1);
  [1, .5, 2].forEach((value, index) => {
    const offset = index * layout.recordSize;
    records.setUint32(offset, key, true);
    records.setUint16(offset + 4, DataUtils.toHalfFloat(value), true);
  });
  records.setUint32(layout.recordSize + PHOTON_RECORD_BYTES, 1, true);
  records.setUint32(2 * layout.recordSize + PHOTON_RECORD_BYTES, 0x10001, true);

  const cache = new PhotonCache(layout, buffer);
  const lamp = { color: new Color(1, 1, 1), power: 1 };
  const rgba = () => Array.from(cache.pixels.slice(cache.findSlot(key) * 4, cache.findSlot(key) * 4 + 4),
    value => DataUtils.fromHalfFloat(value));
  cache.update([lamp], 0);
  assert.deepEqual(rgba(), [1, 0, 0, .5]);
  cache.update([{ ...lamp, power: 0 }], 0);
  assert.deepEqual(rgba(), [0, 0, 0, .5]);
  cache.update([{ ...lamp, power: 0 }], 1);
  assert.deepEqual(rgba(), [0, 0, 0, 2]);
  cache.dispose();
});

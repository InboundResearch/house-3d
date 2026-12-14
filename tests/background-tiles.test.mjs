import assert from 'node:assert/strict';
import test from 'node:test';
import { Box3, BufferGeometry, Float32BufferAttribute, PerspectiveCamera, Ray, Vector2, Vector3 } from 'three';
import { findBackgroundTiles, rayFloorBounds } from '../src/background-tiles.js';
import { BACKGROUND_TILE_COVERAGE, TILE_SIZE, TileQueue } from '../src/sampling.js';

const box = (min, max) => new Box3(new Vector3(...min), new Vector3(...max));

test('Ray bounds include both poses and assign the whole triangle by the shader receiver', () => {
  const geometry = new BufferGeometry();
  geometry.setAttribute('position', new Float32BufferAttribute([
    0, 0, 0, 1, 0, 0, 0, 1, 0,
    8, 0, 0, 9, 0, 0, 8, 1, 0,
    0, 3, 0, 1, 3, 0, 0, 4, 0,
  ], 3));
  geometry.setAttribute('photonSurface', new Float32BufferAttribute([1, 1, 1, 1, 9, 9, 4, 4, 4], 1));
  geometry.setIndex([0, 1, 2, 3, 4, 5, 6, 7, 8]);
  geometry.userData.floors = new Map([['ground', { receiverEnd: 2 }], ['above', { receiverEnd: 5 }]]);
  const bounds = rayFloorBounds(geometry);
  assert.ok(bounds[0].bounds.equals(box([0, 0, 0], [9, 1, 0])));
  assert.ok(bounds[1].bounds.equals(box([0, 3, 0], [1, 4, 0])));
});

test('Every subpixel ray in a culled tile misses the chosen floor bounds', () => {
  const width = 163, height = 187;
  const camera = new PerspectiveCamera(42, width / height, 0.01, 100);
  camera.position.set(5, 8, 13);
  camera.lookAt(0, 1, 0);
  camera.updateMatrixWorld();
  const ground = box([-2, -1, -2], [3, 2, 2]), upper = box([-1, 2, -1], [2, 4, 1]);
  const floors = [{ receiverEnd: 10, bounds: ground }, { receiverEnd: 20, bounds: upper }];
  const lower = findBackgroundTiles(floors, 10, camera, width, height);
  const all = findBackgroundTiles(floors, 20, camera, width, height);
  assert.ok(all.includes(0) && all.includes(1));
  assert.ok(lower.reduce((sum, v) => sum + v, 0) > all.reduce((sum, v) => sum + v, 0));
  const columns = Math.ceil(width / TILE_SIZE);
  const ray = new Ray(camera.position);
  const ndc = new Vector2();
  const point = new Vector3();
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const index = Math.floor(y / TILE_SIZE) * columns + Math.floor(x / TILE_SIZE);
      if (!lower[index]) continue;
      for (const dx of [0.01, 0.5, 0.99]) {
        for (const dy of [0.01, 0.5, 0.99]) {
          ndc.set(2 * (x + dx) / width - 1, 2 * (y + dy) / height - 1);
          ray.direction.copy(point.set(ndc.x, ndc.y, 0.5).unproject(camera)).sub(camera.position).normalize();
          assert.equal(ray.intersectsBox(ground), false);
          if (all[index]) assert.equal(ray.intersectsBox(upper), false);
        }
      }
    }
  }
});

test('A view inside the geometry falls back to tracing all tiles', () => {
  const camera = new PerspectiveCamera(42, 1, 0.01, 100);
  camera.updateMatrixWorld();
  assert.equal(findBackgroundTiles([{ receiverEnd: 3, bounds: box([-1, -1, -1], [1, 1, 1]) }], 3, camera, 128, 128), undefined);
});

test('Background tiles satisfy fade coverage and stay retired until the next scene reset', () => {
  const queue = new TileQueue(3 * TILE_SIZE, TILE_SIZE);
  queue.reset(true, undefined, Uint8Array.of(1, 0, 1));
  assert.deepEqual([...queue.coverage], [BACKGROUND_TILE_COVERAGE, 0, BACKGROUND_TILE_COVERAGE]);
  assert.equal(queue.active, 1);

  const jobs = new Uint16Array(4);
  queue.take(jobs, 1);
  assert.equal(jobs[0], 1);
  queue.present();
  queue.complete(jobs);
  assert.equal(queue.coverage.includes(0), false);
  queue.reconsider();
  assert.equal(queue.active, 1);
  queue.reset();
  assert.equal(queue.active, 3);
  assert.equal(queue.coverage.includes(BACKGROUND_TILE_COVERAGE), false);
});

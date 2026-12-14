import assert from 'node:assert/strict';
import { test } from 'node:test';
import { BufferGeometry, Float32BufferAttribute } from 'three';
import { packSmoothNormals } from '../tools/smooth-normals.mjs';

test('Packed corners share shading across soft creases and retain hard edges and pose tags', () => {
  const geometry = new BufferGeometry();
  const origin = [0, 0, 0], edge = [1, 0, 0];
  geometry.setAttribute('position', new Float32BufferAttribute([
    ...origin, ...edge, 0, 1, 0,
    ...origin, ...edge, 0, 1, .5,
    ...origin, ...edge, 0, 0, 1,
  ], 3));
  const color = new Float32BufferAttribute(Array(9).fill([.5, .5, .5, .4]).flat(), 4);
  const uvLayer = new Float32BufferAttribute(Array(9).fill([0, 0, 2, 23]).flat(), 4);
  geometry.setAttribute('color', color);
  geometry.setAttribute('uvLayer', uvLayer);
  packSmoothNormals(geometry);

  const smoothAt = i => [uvLayer.getZ(i), uvLayer.getW(i), color.getW(i)]
    .map(value => (value - Math.floor(value) - .25) * 8);
  assert.deepEqual(smoothAt(0), smoothAt(3));
  assert.notDeepEqual(smoothAt(0), smoothAt(2));
  assert.deepEqual(smoothAt(6), [0, -1, 0]);
  assert.equal(Math.round(uvLayer.getZ(0)), 2);
  assert.equal(Math.floor(uvLayer.getW(0)), 23);
  assert.equal(Math.floor(color.getW(0)) / 255, .4);
  geometry.dispose();
});

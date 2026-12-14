import assert from 'node:assert/strict';
import test from 'node:test';
import { CameraHierarchy, firstCameraStride } from '../src/camera-hierarchy.js';

test('The moving preview uses a stride wide enough to fit its ray budget', () => {
  assert.equal(firstCameraStride(440, 956, 38000), 4);
  assert.equal(firstCameraStride(880, 1912, 38000), 8);
  assert.equal(firstCameraStride(1320, 2868, 38000), 16);
  assert.equal(firstCameraStride(860, 1864, 16384), 16);
});

for (const finalStride of [2, 4]) test(`Camera refinement to stride ${finalStride} inherits rays and ranks tiles`, () => {
  const renderSize = { value: { x: 129, y: 137 } };
  const hierarchy = new CameraHierarchy();
  hierarchy.finalStride = finalStride;
  const accumulation = {};
  const uniforms = {
    renderSize, previousFrame: { value: accumulation },
    cameraStride: { value: 0 }, inheritCameraSamples: { value: false },
    encodeRadiance: { value: false }, exposure: { value: 1 },
  };
  let bound;
  const renderer = {
    setRenderTarget(target) { bound = target; },
    render() { assert.equal(bound, hierarchy.noiseTarget); },
    readRenderTargetPixels(_target, _x, _y, width, height, pixels) {
      for (let index = 0; index < width * height; index++) pixels[4 * index] = index;
    },
  };
  let priorScore = 255, priorStride;
  const quad = { render() {
    assert.equal(bound, hierarchy.current);
    assert.equal(bound.scissorTest, true);
    assert.equal(bound.scissor.y % 2, 0);
    assert.equal(bound.scissor.x % 2, 0);
    const inherits = hierarchy.parentStride > 0;
    assert.equal(uniforms.inheritCameraSamples.value, inherits);
    assert.equal(uniforms.previousFrame.value, inherits ? hierarchy.parent.texture : accumulation);
    if (priorStride !== hierarchy.stride) priorScore = 255;
    if (inherits) {
      const patch = hierarchy.patches[hierarchy.nextPatch];
      assert.ok(patch.noise <= priorScore);
      assert.equal(hierarchy.coverage.image.data[patch.index], 0);
      priorScore = patch.noise;
    }
    priorStride = hierarchy.stride;
  } };
  try {
    let partials = 0;
    while (!hierarchy.ready) {
      hierarchy.render(renderer, quad, uniforms, 360, 1024);
      if (!hierarchy.complete) partials++;
      assert.equal(bound, null);
      assert.equal(uniforms.previousFrame.value, accumulation);
      assert.equal(uniforms.cameraStride.value, 0);
    }
    assert.ok(partials > 0);
    const levels = [
      { stride: 8, sampled: 306, inherited: 0 },
      { stride: 4, sampled: 849, inherited: 306 },
      { stride: 2, sampled: 3330, inherited: 1155 },
    ];
    assert.deepEqual(hierarchy.levels, finalStride === 4 ? levels.slice(0, 2) : levels);
    assert.equal(hierarchy.noiseQuad.material.uniforms.patchSize.value, 16 / finalStride);
    assert.equal(hierarchy.finePriority.at(-1), 80);
    hierarchy.releaseTargets();
    assert.equal(hierarchy.current.width, 1);
    hierarchy.reset();
    assert.equal(hierarchy.ready, false);
    assert.deepEqual(hierarchy.levels, []);
  } finally {
    hierarchy.dispose();
  }
});

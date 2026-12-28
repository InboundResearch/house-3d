import assert from 'node:assert/strict';
import { test } from 'node:test';
import { FloatType, HalfFloatType } from 'three';
import { HouseTracer } from '../src/tracer.js';
import { RayTiles } from '../src/tile-renderer.js';
import { EDGE_SAMPLES, PREVIEW_BLEND_SAMPLES, MAX_LIGHTING_SAMPLES, SAMPLE_TEXTURE_WIDTH, TileQueue, TILE_SIZE,
  makeSampleCoordinates, shouldCheckConvergence } from '../src/sampling.js';

test('The packed sequence provides 65,536 unique camera and bounce samples', () => {
  assert.equal(MAX_LIGHTING_SAMPLES, 2 ** 16);
  const coordinates = makeSampleCoordinates();
  assert.equal(coordinates.length / (SAMPLE_TEXTURE_WIDTH * 4), 1024);
  assert.equal(shouldCheckConvergence(8), false);
  for (const checkpoint of [16, 24, 512, 1024, 3072, 4096, 6144, 8192, 12288, 16384, 24576, 32768, 49152]) {
    assert.equal(shouldCheckConvergence(checkpoint), true);
  }
  for (let dimension = 0; dimension < 8; dimension++) {
    const values = new Set();
    const min = dimension < 2 ? -.5 : 0;
    for (let offset = dimension; offset < coordinates.length; offset += 8) {
      const value = coordinates[offset];
      assert(value >= min && value < min + 1);
      values.add(value);
    }
    assert.equal(values.size, MAX_LIGHTING_SAMPLES);
  }
  const quadrants = new Set();
  for (let i = 0; i < EDGE_SAMPLES; i++) {
    quadrants.add(`${coordinates[8 * i] >= 0},${coordinates[8 * i + 1] >= 0}`);
  }
  assert.equal(quadrants.size, 4);
});

test('Live refresh captures the current blend before resetting tile coverage', () => {
  const [image, history, scratch] = Array.from({ length: 3 }, () => ({ texture: {}, setSize() {} }));
  const uniforms = {
    image: { value: image.texture }, historyImage: { value: history.texture },
    cameraPreviewSamples: { value: 0 },
    linearOutput: { value: false }, useHistory: { value: false }, usePreview: { value: true }, liveHistory: { value: false },
    tiled: { value: true }, transitionProgress: { value: 1 },
    cameraStride: { value: 0 }, refineCamera: { value: false },
    exposure: { value: .5 }, skyPower: { value: 0 }, toneMap: { value: true },
    historyExposure: { value: 1 }, historyToneMap: { value: false },
  };
  let bound = null;
  const steps = [];
  const tracer = Object.assign(Object.create(HouseTracer.prototype), {
    presented: true, presentedDisplay: { exposure: 2, skyPower: 8 }, historyFrame: history, historyScratch: scratch,
    canvas: { width: 10, height: 10 }, viewportWidth: 10, viewportHeight: 10, appliedResolution: 1,
    pendingResetReasons: new Set(),
    displayMaterial: { uniforms },
    renderer: { setRenderTarget: target => { bound = target; } },
    displayQuad: { render: () => {
      assert.ok(uniforms.linearOutput.value);
      assert.equal(uniforms.exposure.value, 2);
      assert.equal(uniforms.skyPower.value, 8);
      assert.notEqual(bound.texture, uniforms.image.value);
      assert.notEqual(bound.texture, uniforms.historyImage.value);
      steps.push(bound);
    } },
    tiles: { start: () => steps.push('reset tile counts'), queue: { sampleLimit: 8 } },
    uniforms: { skyPower: { value: 0 }, sunPower: { value: 0 }, lightCount: { value: 1 },
      modelView: { value: false }, tiled: { value: false }, adaptiveSampling: { value: false } },
    updateCameraUniforms() {}, scheduleFrame() {},
  });
  tracer.refreshScene('doors');
  tracer.refreshScene('daylight');
  tracer.refreshScene('doors');
  assert.equal(tracer.resetPending, true);
  assert.deepEqual(steps, []);
  tracer.startTiles();
  assert.deepEqual(tracer.lastReset.reasons, ['doors', 'daylight']);
  assert.deepEqual(steps, [scratch, 'reset tile counts']);
  assert.equal(tracer.historyFrame, scratch);
  assert.equal(uniforms.useHistory.value, true);
  assert.equal(uniforms.liveHistory.value, true);
  assert.equal(uniforms.usePreview.value, false);
  assert.equal(uniforms.transitionProgress.value, 0);
  assert.equal(uniforms.exposure.value, .5);
  assert.equal(uniforms.skyPower.value, 0);
  assert.equal(uniforms.historyExposure.value, 2);
  assert.equal(uniforms.historyToneMap.value, true);
  assert.equal(uniforms.linearOutput.value, false);
  assert.equal(bound, scratch);

  tracer.refreshScene('lights');
  tracer.startTiles();
  assert.deepEqual(tracer.lastReset.reasons, ['lights']);
  assert.deepEqual(steps, [scratch, 'reset tile counts', history, 'reset tile counts']);
  assert.equal(tracer.historyFrame, history);
  assert.equal(bound, history);
  assert.equal(tracer.resetPending, false);
});

test('The latest scene interrupts the queue before an old GPU result can retire tiles', t => {
  const callbacks = [];
  globalThis.requestAnimationFrame = callback => callbacks.push(callback);
  globalThis.document = { hidden: false };
  t.after(() => {
    delete globalThis.requestAnimationFrame;
    delete globalThis.document;
  });

  const steps = [];
  let ready = false;
  const queue = { active: 1, coverage: Uint8Array.of(0) };
  const tracer = Object.assign(Object.create(HouseTracer.prototype), {
    active: true, geometry: {}, presented: true,
    pendingResetReasons: new Set(),
    graphics: { checkLoss: () => false },
    gpuQueue: { ready: () => ready, submitted: () => steps.push('submit') },
    metrics: { presents: 0 },
    uniforms: { modelView: { value: false }, encodeRadiance: { value: false } },
    displayMaterial: { uniforms: {
      useHistory: { value: true }, usePreview: { value: false }, liveHistory: { value: false }, tiled: { value: true },
      exposure: { value: 1 }, skyPower: { value: 0 }, cloud: { value: 0 }, modelView: { value: false },
      toneMap: {}, transitionProgress: { value: 0 },
      showSampleHeatmap: { value: false },
    } },
    renderer: { setRenderTarget(target) {
      assert.equal(target, null);
      steps.push('bind canvas');
    } },
    displayQuad: { render: () => steps.push('display') },
    tiles: { queue, complete: () => { steps.push('complete'); return false; }, prepare: () => 0 },
    startTiles() {
      steps.push('reset');
      queue.active = 0;
      this.resetPending = false;
    },
    onError(error) { throw error; },
  });
  tracer.queueSceneUpdate(() => steps.push('old'));
  callbacks.shift()();
  assert.deepEqual(steps, []);
  tracer.queueSceneUpdate(() => {
    steps.push('latest');
    tracer.refreshScene('lights');
  });
  assert.equal(callbacks.length, 1);
  ready = true;
  callbacks.shift()();
  assert.deepEqual(steps, ['latest', 'reset', 'complete', 'bind canvas', 'display', 'submit']);
  assert.equal(tracer.historyPending, true);

  callbacks.shift()();
  assert.equal(tracer.pending, 0);
  tracer.queueSceneUpdate(() => steps.push('idle update'));
  callbacks.shift()();
  assert.deepEqual(steps.slice(-2), ['idle update', 'complete']);
});

test('Variance diagnostics use actual counts for unsampled and retired tiles', () => {
  const queue = new TileQueue(TILE_SIZE * 2, TILE_SIZE);
  const tiles = Object.assign(Object.create(RayTiles.prototype), {
    queue, countVersion: 1, sampleCountsVersion: -1,
  });
  queue.counts[1] = 65536;
  queue.coverage[1] = 255;
  const texture = tiles.sampleCountTexture();
  assert.deepEqual([...texture.image.data], [0, 65536]);
  const version = texture.version;
  assert.equal(tiles.sampleCountTexture().version, version);
  queue.counts[0] = 1;
  tiles.countVersion++;
  assert.equal(tiles.sampleCountTexture(), texture);
  assert.deepEqual([...texture.image.data], [1, 65536]);
  assert.equal(texture.version, version + 1);
  texture.dispose();
});

test('Split lighting draws both contributions for the same jobs and publishes one sample per tile', () => {
  const passes = [];
  let target;
  const renderer = {
    setRenderTarget(next) { target = next; },
    render() { assert.equal(target, tiles.accumulation); },
  };
  const tiles = new RayTiles(renderer, HalfFloatType, 4 * TILE_SIZE ** 2, true, true);
  tiles.resize(2 * TILE_SIZE, 2 * TILE_SIZE);
  assert.equal(tiles.prepare(2 * TILE_SIZE ** 2), 2);
  assert.equal(tiles.directFrame.texture.type, FloatType);
  const jobs = tiles.jobs.slice(0, 8);
  function assertBatch(targetToCheck) {
    assert.equal(target, targetToCheck);
    assert.deepEqual(tiles.jobs.slice(0, 8), jobs);
    assert.equal(tiles.uniforms.jobCount.value, 2);
    assert.deepEqual(target.viewport.toArray(), [0, 0, 2 * TILE_SIZE, TILE_SIZE]);
  }
  tiles.render({ render() { assertBatch(tiles.scratch); } }, { checkpoint: pass => passes.push(pass) },
    { render() { assertBatch(tiles.directFrame); } });
  assert.deepEqual(passes, ['direct-ray-draw', 'ray-draw', 'accumulation-copy']);
  assert.equal(tiles.stats.directDraws, 1);
  assert.equal(tiles.stats.batches, 1);
  assert.equal(tiles.stats.tileSamples, 2);
  assert.equal(tiles.queue.counts.reduce((total, n) => total + n, 0), 2);
  assert.equal(target, tiles.accumulation);
  tiles.dispose();
});

test('Each run shuffles the first pass and visits every tile once', t => {
  const random = t.mock.method(Math, 'random', () => 0);
  const queue = new TileQueue(TILE_SIZE * 2, TILE_SIZE * 2);
  const jobs = new Uint16Array(16);
  function firstPass() {
    assert.equal(queue.take(jobs, 4), 4);
    assert.deepEqual([jobs[2], jobs[6], jobs[10], jobs[14]], [0, 0, 0, 0]);
    return [0, 4, 8, 12].map(offset => jobs[offset] + jobs[offset + 1] * 2);
  }
  assert.deepEqual(firstPass(), [1, 2, 3, 0]);
  random.mock.mockImplementation(() => .5);
  queue.reset();
  assert.deepEqual(firstPass(), [0, 3, 1, 2]);
});

test('A batch can publish tiles at different sample counts before the whole image catches up', () => {
  const queue = new TileQueue(TILE_SIZE * 2 + 1, TILE_SIZE - 1);
  const jobs = new Uint16Array(8);
  const errors = new Uint8Array(8);
  assert.equal(queue.take(jobs, 2), 2);
  const firstTiles = [jobs[0], jobs[4]];
  assert.deepEqual([jobs[2], jobs[6]], [0, 0]);
  assert.notEqual(firstTiles[0], firstTiles[1]);
  queue.present();
  assert.equal(queue.counts.filter(count => count === 1).length, 2);
  assert.equal(queue.counts.filter(count => count === 0).length, 1);
  queue.complete(jobs, errors);
  assert.equal(queue.take(jobs, 2), 2);
  assert.deepEqual([jobs[2], jobs[6]], [0, 1]);
  assert(!firstTiles.includes(jobs[0]));
  assert.equal(jobs[4], firstTiles[0]);
  assert.equal(jobs[1] + jobs[5], 0);
});

test('Settled tiles retire independently while noisy tiles continue to the sample cap', () => {
  const queue = new TileQueue(TILE_SIZE * 3, TILE_SIZE - 1);
  const jobs = new Uint16Array(8);
  const errors = new Uint8Array(8);
  let previous = 0;
  let lastIndex;
  while (queue.active) {
    const count = queue.take(jobs, 2);
    for (let i = 0; i < count; i++) {
      const tile = jobs[4 * i];
      const count = jobs[4 * i + 2] + 1;
      // Tile 1 is quiet at 16, noisy at 24, then quiet from 32 onward.
      errors[4 * i] = tile === 2 || (tile === 1 && count === 24) ? 8 : 0;
      if (tile === 2) lastIndex = count - 1;
    }
    queue.present();
    queue.complete(jobs, errors);
    assert(++previous <= MAX_LIGHTING_SAMPLES + 32);
  }
  assert.equal(lastIndex, 65535);
  assert.deepEqual([...queue.counts], [24, 48, 65536]);
  assert.deepEqual([...queue.coverage], [255, 255, 255]);
  assert.equal(queue.take(jobs, 2), 0);
  queue.reset(false);
  assert.deepEqual([...queue.counts], [0, 0, 0]);
  assert.deepEqual([...queue.coverage], [0, 0, 0]);
  while (queue.active) {
    queue.take(jobs, 2);
    assert.equal(queue.probe, false);
    queue.present();
    queue.complete(jobs, errors);
  }
  assert.deepEqual([...queue.counts], Array(3).fill(EDGE_SAMPLES));
});

test('Exposure changes reconsider retired tiles without resetting their sample counts', () => {
  const queue = new TileQueue(TILE_SIZE * 2, TILE_SIZE);
  queue.counts.set([24, MAX_LIGHTING_SAMPLES]);
  queue.coverage.fill(255);
  queue.stable.fill(2);
  queue.length = 0;
  queue.reconsider();
  assert.equal(queue.active, 1);
  assert.deepEqual([...queue.stable], [0, 0]);
  const jobs = new Uint16Array(8);
  assert.equal(queue.take(jobs, 2), 1);
  assert.equal(jobs[0], 0);
  assert.equal(jobs[2], 24);
  queue.present();
  assert.deepEqual([...queue.counts], [25, 65536]);
  assert.deepEqual([...queue.coverage], [PREVIEW_BLEND_SAMPLES, 255]);
});

test('Late samples increase counts without changing the presentation coverage texture', () => {
  const queue = new TileQueue(TILE_SIZE, TILE_SIZE);
  queue.counts[0] = PREVIEW_BLEND_SAMPLES - 1;
  queue.coverage[0] = PREVIEW_BLEND_SAMPLES - 1;
  const jobs = new Uint16Array(4);
  const noisy = new Uint8Array([12]);
  queue.take(jobs, 1);
  assert.equal(queue.present(), true);
  queue.complete(jobs, noisy);
  queue.take(jobs, 1);
  assert.equal(queue.present(), false);
  assert.equal(queue.counts[0], PREVIEW_BLEND_SAMPLES + 1);
  assert.equal(queue.coverage[0], PREVIEW_BLEND_SAMPLES);
});

test('A first sample makes each tile available for presentation', () => {
  const queue = new TileQueue(TILE_SIZE * 2, TILE_SIZE);
  const jobs = new Uint16Array(4);
  assert.deepEqual([...queue.coverage], [0, 0]);
  queue.take(jobs, 1);
  queue.present();
  assert.equal(queue.coverage[jobs[0]], 1);
  assert.equal(queue.coverage[1 - jobs[0]], 0);
  queue.complete(jobs);
  queue.take(jobs, 1);
  queue.present();
  assert.deepEqual([...queue.coverage], [1, 1]);
  queue.reset();
  assert.deepEqual([...queue.coverage], [0, 0]);
});

test('Fixed ray test samples beyond the Model view limit without convergence probes', () => {
  const queue = new TileQueue(TILE_SIZE * 2, TILE_SIZE);
  queue.reset(false, 128);
  const jobs = new Uint16Array(8);
  for (let count = 0; count < 128; count++) {
    assert.equal(queue.take(jobs, 2), 2);
    assert.deepEqual([jobs[2], jobs[6]], [count, count]);
    assert.equal(queue.probe, false);
    queue.present();
    queue.complete(jobs);
  }
  assert.equal(queue.active, 0);
  assert.deepEqual([...queue.counts], [128, 128]);
});

test('Noise priority keeps unmeasured tiles in FIFO order then schedules the highest noise first', t => {
  t.mock.method(Math, 'random', () => 0);
  const queue = new TileQueue(TILE_SIZE * 4, TILE_SIZE);
  assert.equal(new TileQueue(TILE_SIZE, TILE_SIZE, false).prioritizeNoise, false);
  const jobs = new Uint16Array(12);
  const errors = new Uint8Array(12);
  const next = limit => {
    const count = queue.take(jobs, limit);
    return Array.from({ length: count }, (_, i) => jobs[4 * i]);
  };
  const complete = (...scores) => {
    queue.present();
    scores.forEach((score, i) => { errors[4 * i] = score; });
    queue.complete(jobs, errors);
  };
  for (let sample = 0; sample < 15; sample++) {
    assert.deepEqual(next(3), [1, 2, 3]);
    complete();
    assert.deepEqual(next(1), [0]);
    complete();
  }
  assert.deepEqual(next(3), [1, 2, 3]);
  assert.equal(queue.probe, true);
  complete(4, 8, 8);
  assert.deepEqual(next(3), [0, 2, 3]);
  complete(1, 0, 0);
  assert.deepEqual(next(3), [2, 3, 1]);
  complete();

  queue.reconsider();
  assert.deepEqual(next(3), [1, 2, 3]);

  queue.reset(false);
  for (let sample = 0; sample < EDGE_SAMPLES; sample++) {
    assert.deepEqual(next(3), [1, 2, 3]);
    complete();
    assert.deepEqual(next(1), [0]);
    complete();
  }
  assert.equal(queue.active, 0);
});

test('A radiance seed can fade out before a quiet tile retires', () => {
  const queue = new TileQueue(16, 16);
  queue.reset(true, 100, null, 48);
  const jobs = new Uint16Array(4);
  const errors = new Uint8Array(4);
  for (let count = 1; count <= 48; count++) {
    assert.equal(queue.take(jobs, 1), 1);
    assert.equal(jobs[2], count - 1);
    queue.present();
    assert.equal(queue.complete(jobs, errors), count === 48);
  }
  assert.equal(queue.active, 0);
});

test('Quiet and noisy tiles finish the radiance transition together', () => {
  const queue = new TileQueue(32, 16);
  queue.reset(true, 100, null, 24);
  const jobs = new Uint16Array(4);
  const errors = new Uint8Array(4);
  for (let count = 1; count <= 24; count++) {
    for (let i = 0; i < 2; i++) {
      assert.equal(queue.take(jobs, 1), 1);
      assert.equal(jobs[2], count - 1);
      errors[0] = jobs[0] === 0 ? 0 : 255;
      queue.present();
      queue.complete(jobs, errors);
    }
  }
  assert.deepEqual([...queue.counts], [24, 24]);
  assert.equal(queue.active, 1);
  assert.equal(queue.take(jobs, 1), 1);
  assert.equal(jobs[0], 1);
  assert.equal(jobs[2], 24);
});

test('Influence orders the first sweep and cannot starve any tile', () => {
  const queue = new TileQueue(80, 16);
  queue.reset(true, 24, [false, false, false, false, true], 24, Uint8Array.of(0, 80, 100, 255, 255));
  const jobs = new Uint16Array(4);
  const take = (tile, sample, pending) => {
    assert.equal(queue.take(jobs, 1), 1);
    assert.deepEqual([...jobs], [tile, 0, sample, 0]);
    queue.present();
    queue.complete(jobs);
    assert.equal(queue.influencePending, pending);
  };
  take(3, 0, 3);
  take(2, 0, 2);
  take(1, 0, 1);
  take(0, 0, 0);
  take(3, 1, 0);
  assert.equal(queue.counts[4], 0);

  const fifo = new TileQueue(32, 16, false);
  fifo.reset(true, 24, null, 24, Uint8Array.of(255, 0));
  assert.equal(fifo.influencePending, 0);
  assert.deepEqual([...fifo.noise], [0, 0]);
});


test('Partial reset resumes unchanged unfinished tiles after the changed tiles warm up', () => {
  const queue = new TileQueue(64, 16);
  queue.counts.set([24, 7, 32, 0]);
  queue.coverage.set([255, 3, 255, 254]);
  queue.reset(true, 128, [0, 0, 0, 1], 3, undefined, Uint8Array.of(1, 1, 0, 1));
  assert.deepEqual([...queue.counts], [24, 7, 0, 0]);
  assert.deepEqual([...queue.coverage], [255, 253, 0, 254]);
  assert.equal(queue.retainedTiles, 2);
  assert.equal(queue.active, 2);
  const jobs = new Uint16Array(4);
  for (let count = 0; count < 3; count++) {
    assert.equal(queue.take(jobs, 1), 1);
    assert.equal(jobs[0], 2);
    assert.equal(jobs[2], count);
    queue.present();
    queue.complete(jobs);
  }
  // The changed tile may be ahead in the queue, followed by the deferred tile.
  const batch = new Uint16Array(8);
  assert.equal(queue.take(batch, 2), 2);
  assert.deepEqual([batch[0], batch[2], batch[4], batch[6]], [2, 3, 1, 7]);
  queue.reset();
  assert.equal(queue.retainedTiles, 0);
  assert.ok(queue.counts.every(value => value === 0));
});

test('Partial reset discards unfinished tiles when the sampling mode changes', () => {
  const queue = new TileQueue(32, 16);
  queue.counts.set([5, 24]);
  queue.coverage.set([3, 255]);
  queue.reset(false, 8, undefined, 24, undefined, Uint8Array.of(1, 1));
  assert.deepEqual([...queue.counts], [0, 24]);
  assert.equal(queue.retainedTiles, 1);
  assert.equal(queue.active, 1);
});

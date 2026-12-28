import assert from 'node:assert/strict';
import test from 'node:test';
import { Box3, HalfFloatType, PerspectiveCamera, Vector3 } from 'three';
import { HouseTracer } from '../src/tracer.js';
import { RayTiles } from '../src/tile-renderer.js';
import { TILE_IN_UNCHANGED_ROOM, TILE_TOUCHES_AFFECTED_ROOM } from '../src/ray-passes.js';
import { BACKGROUND_TILE_COVERAGE } from '../src/sampling.js';

function makeTracer(mobile = true) {
  const operations = [];
  const tracer = Object.assign(Object.create(HouseTracer.prototype), {
    mobile, renderIndicator: 'tiles', needsDisplay: true, nextPresentAt: 0,
    metrics: { presents: 0 }, frameDirty: false, hasBatch: true,
    renderer: {
      canvasBinds: 0,
      setRenderTarget(target) {
        assert.equal(target, null);
        this.canvasBinds++;
      },
    },
    pendingResetReasons: new Set(),
    prepareTiles() { return this.hasBatch; },
    displayMaterial: { uniforms: {
      exposure: { value: 1 }, skyPower: { value: 0 }, cloud: { value: 0 }, modelView: { value: false },
      showActiveTiles: { value: true }, toneMap: {}, transitionProgress: { value: 0 },
      tiled: { value: true }, useHistory: { value: false }, liveHistory: { value: false },
      showSampleHeatmap: { value: false }, sampleHeatExponent: { value: 12 }, usePreview: { value: false },
      cameraStride: { value: 0 }, refineCamera: { value: false }, cameraPreviewSamples: { value: 0 },
    } },
    uniforms: { modelView: { value: false }, encodeRadiance: { value: false },
      doorPoseBits: { value: 0 } },
    displayQuad: { render() {
      operations.push(tracer.displayMaterial.uniforms.showActiveTiles.value ? 'active tiles' : 'display');
    } },
    tiles: {
      queue: { coverage: Uint8Array.of(0) },
      render: () => operations.push('trace'),
    },
    gpuQueue: { submitted: () => operations.push('fence') },
  });
  return { tracer, operations };
}

test('Mobile keeps the indicator enabled while sampling between presentations', () => {
  const { tracer, operations } = makeTracer();
  tracer.renderFrame(0);
  assert.deepEqual(operations.splice(0), ['trace', 'active tiles', 'fence']);
  tracer.renderFrame(50);
  tracer.renderFrame(100);
  assert.deepEqual(operations.splice(0), ['trace', 'fence', 'trace', 'fence']);
  assert.equal(tracer.renderer.canvasBinds, 1);
  tracer.renderFrame(150);
  assert.deepEqual(operations.splice(0), ['trace', 'active tiles', 'fence']);
  tracer.renderFrame(300);
  assert.deepEqual(operations.splice(0), ['trace', 'active tiles', 'fence']);
  assert.equal(tracer.metrics.presents, 3);
  assert.equal(tracer.renderer.canvasBinds, 3);
});

test('A phone publishes pending tile changes immediately when sampling finishes', () => {
  const { tracer, operations } = makeTracer();
  tracer.renderFrame(0);
  tracer.hasBatch = false;
  tracer.frameDirty = true;
  tracer.renderFrame(50);
  assert.deepEqual(operations, ['trace', 'active tiles', 'fence', 'active tiles', 'fence']);
  assert.equal(tracer.frameDirty, false);
  tracer.renderFrame(100);
  assert.equal(operations.length, 5);
});

test('The separate presentation canvas copies only finished visible updates at drawing-buffer size', () => {
  const { tracer, operations } = makeTracer();
  tracer.canvas = { width: 430, height: 775 };
  tracer.presentation = {
    canvas: { width: 300, height: 150 },
    drawImage(source, x, y) {
      assert.equal(source, tracer.canvas);
      assert.deepEqual([x, y], [0, 0]);
      assert.deepEqual([this.canvas.width, this.canvas.height], [source.width, source.height]);
      operations.push('copy frame');
    },
  };
  tracer.renderFrame(0);
  tracer.renderFrame(50);
  tracer.canvas.width = 775;
  tracer.canvas.height = 430;
  tracer.renderFrame(150);
  assert.deepEqual(operations, [
    'trace', 'active tiles', 'copy frame', 'fence',
    'trace', 'fence',
    'trace', 'active tiles', 'copy frame', 'fence',
  ]);
});

test('Changing the display mode presents promptly between scheduled phone updates', () => {
  const { tracer, operations } = makeTracer();
  tracer.renderFrame(0);
  tracer.presented = true;
  tracer.scheduleFrame = () => {};
  tracer.setRenderIndicator('off');
  tracer.renderFrame(50);
  assert.deepEqual(operations, ['trace', 'active tiles', 'fence', 'trace', 'display', 'fence']);
});

test('Loading a floor restores the camera without scheduling progressive camera work', () => {
  const { tracer } = makeTracer();
  const pose = { position: [3, 4, 5], target: [1, 2, 3], fov: 48 };
  tracer.camera = new PerspectiveCamera(pose.fov);
  tracer.controls = {
    target: new Vector3(),
    update() {
      assert.equal(tracer.settingFloorView, true);
      assert.equal(tracer.cameraMoving, false);
    },
  };
  tracer.geometry = { userData: { floors: new Map([['main', {
    floorElevation: 2, receiverEnd: 8, bounds: new Box3(new Vector3(), new Vector3(7, 7, 7)),
  }]]) } };
  tracer.uniforms.visibleReceiverMax = { value: 0 };
  tracer.progressiveCamera = true;
  tracer.cameraMoving = true;
  tracer.scheduleFrame = () => {};

  tracer.setFloorView('main', pose);

  assert.equal(tracer.cameraMoving, false);
  assert.deepEqual([...tracer.pendingResetReasons], ['floor']);
  assert.deepEqual(tracer.cameraPose(), pose);

  // Change levels while a previous orbit is still refining, with a live
  // lighting update waiting for the same frame.
  tracer.pendingResetReasons.clear();
  tracer.restartSampling('lights');
  tracer.draw(false, 'camera');
  tracer.renderCameraHierarchy = () => assert.fail('The previous orbit must not restart on a new floor');
  tracer.setFloorView('main', pose);
  assert.deepEqual([...tracer.pendingResetReasons], ['lights', 'floor']);
  tracer.renderFrame(0);
});

test('Raster preview takes precedence during movement and returns to ray samples after settling', () => {
  const { tracer, operations } = makeTracer();
  const { uniforms: display } = tracer.displayMaterial;
  tracer.progressiveCamera = true;
  tracer.rasterPreview = true;
  tracer.cameraMoving = true;
  tracer.resetPending = true;
  tracer.pendingResetReasons.add('camera');
  tracer.previewFrame = { texture: 'ray preview' };
  display.previewImage = { value: null };
  tracer.uniforms.tiled = { value: false };
  tracer.uniforms.adaptiveSampling = { value: false };
  tracer.updateCameraUniforms = () => {};
  tracer.rasterView = () => ({ render() { operations.push('raster'); return 'raster preview'; } });
  tracer.renderCameraHierarchy = () => assert.fail('Raster preview must take precedence');

  tracer.renderFrame(0);
  assert.equal(display.previewImage.value, 'raster preview');
  assert.equal(display.tiled.value, false);
  assert.deepEqual(operations.splice(0), ['raster', 'active tiles', 'fence']);

  tracer.cameraMoving = false;
  tracer.resetPending = true;
  display.usePreview.value = true;
  tracer.renderFrame(150);
  assert.ok(operations.includes('trace'));
  assert.ok(!operations.includes('raster'));
});

test('The sample heat map redraws an idle render at a different scale without resampling', () => {
  const { tracer, operations } = makeTracer();
  const display = tracer.displayMaterial.uniforms;
  display.tiled = { value: true };
  display.sampleCounts = { value: null };
  tracer.tiles.sampleCountTexture = () => 'counts';
  tracer.presented = true;
  tracer.hasBatch = false;
  tracer.scheduleFrame = () => {};
  tracer.setRenderIndicator('samples');
  assert.equal(display.showSampleHeatmap.value, true);
  assert.equal(display.sampleHeatExponent.value, 12);
  tracer.renderFrame(0);
  assert.equal(display.sampleCounts.value, 'counts');
  assert.equal(tracer.needsDisplay, false);

  tracer.setSampleHeatExponent(14);
  assert.equal(display.sampleHeatExponent.value, 14);
  assert.equal(tracer.needsDisplay, true);
  tracer.renderFrame(50);
  assert.deepEqual(operations, ['display', 'fence', 'display', 'fence']);
});

test('Submission diagnostics distinguish history, convergence, sampling and presentation', () => {
  const { tracer } = makeTracer();
  tracer.lastSubmission = {};
  tracer.resetPending = true;
  tracer.historyPending = true;
  tracer.tiles.stats = { probes: 0 };
  tracer.tiles.queue.probe = true;
  tracer.prepareTiles = () => {
    tracer.resetPending = false;
    tracer.tiles.stats.probes++;
    return 2;
  };
  tracer.renderFrame(0);
  assert.deepEqual(tracer.lastSubmission, {
    at: performance.timeOrigin, batchTiles: 2, convergencePass: true, probeReadback: true,
    tilesRestarted: true, historyCapture: true, cameraPreview: false, present: true,
  });

  tracer.tiles.queue.probe = false;
  tracer.prepareTiles = () => 2;
  tracer.renderFrame(50);
  assert.deepEqual(tracer.lastSubmission, {
    at: performance.timeOrigin + 50, batchTiles: 2, convergencePass: false, probeReadback: false,
    tilesRestarted: false, historyCapture: false, cameraPreview: false, present: false,
  });
});

for (const hasPreview of [true, false]) {
  const description = hasPreview ? 'reuses the drag preview' : 'draws the missing final preview once';
  test(`Camera recovery ${description} before sampling full-resolution tiles`, () => {
    const { tracer, operations } = makeTracer();
    const preview = {};
    const display = tracer.displayMaterial.uniforms;
    display.usePreview.value = hasPreview;
    display.previewImage = { value: preview };
    display.tiled = { value: false };
    Object.assign(tracer, {
      resetPending: true, needsDisplay: false,
      pendingResetReasons: new Set(['camera']),
      renderPreview() {
        operations.push('motion preview');
        this.resetPending = false;
      },
      prepareTiles() {
        operations.push('prepare full tiles');
        assert.equal(display.previewImage.value, preview);
        assert.equal(display.usePreview.value, true);
        display.tiled.value = true;
        this.resetPending = false;
        return 1;
      },
    });

    tracer.renderFrame(0);
    if (!hasPreview) {
      assert.deepEqual(operations.splice(0), ['motion preview', 'active tiles', 'fence']);
      tracer.renderFrame(50);
    }
    assert.deepEqual(operations, ['prepare full tiles', 'trace', 'active tiles', 'fence']);
  });
}


for (const mobile of [true, false]) {
  test(`A live scene fades over time even when ${mobile ? 'mobile' : 'desktop'} sampling ends first`, () => {
    const { tracer } = makeTracer(mobile);
    const display = tracer.displayMaterial.uniforms;
    display.useHistory.value = true;
    tracer.renderFrame(0);
    assert.equal(tracer.historyFadeStartedAt, undefined);
    assert.equal(display.transitionProgress.value, 0);

    tracer.tiles.queue.coverage[0] = 1;
    tracer.renderFrame(250);
    assert.equal(tracer.historyFadeStartedAt, 250);
    assert.equal(display.transitionProgress.value, 0);

    tracer.hasBatch = false;
    tracer.renderFrame(430);
    assert.equal(display.transitionProgress.value, 0.5);
    tracer.renderFrame(610);
    assert.equal(display.transitionProgress.value, 1);
    assert.equal(display.useHistory.value, false);
    assert.equal(tracer.historyFadeStartedAt, null);

    tracer.renderFrame(800);
    assert.equal(tracer.metrics.presents, 4);
  });
}

test('Live changes publish fresh tiles immediately and drop history on first coverage', () => {
  const { tracer, operations } = makeTracer();
  const display = tracer.displayMaterial.uniforms;
  display.useHistory.value = true;
  display.liveHistory.value = true;
  tracer.tiles.queue.coverage = Uint8Array.of(1, 0);

  tracer.renderFrame(0);
  assert.deepEqual(operations.splice(0), ['trace', 'active tiles', 'fence']);
  assert.equal(display.useHistory.value, true);
  assert.equal(display.liveHistory.value, true);
  assert.equal(tracer.historyFadeStartedAt, undefined);

  tracer.tiles.queue.coverage[1] = 1;
  tracer.renderFrame(40);
  assert.deepEqual(operations, ['trace', 'active tiles', 'fence']);
  assert.equal(display.useHistory.value, false);
  assert.equal(display.liveHistory.value, false);
  assert.equal(tracer.historyFadeStartedAt, undefined);
});

for (const sampleLimit of [32, 4]) {
  test(`Daylight keeps the previous frame while fresh tiles reach their ${sampleLimit >= 8 ? 'blend target' : 'sample limit'}`, () => {
    const { tracer } = makeTracer();
    const display = tracer.displayMaterial.uniforms;
    const queue = tracer.tiles.queue;
    const target = Math.min(8, sampleLimit);
    Object.assign(queue, {
      sampleLimit,
      coverage: Uint8Array.of(0, 3, BACKGROUND_TILE_COVERAGE),
      counts: Uint32Array.of(0, target, 0),
    });
    tracer.daylightHandoff = true;
    display.useHistory.value = true;

    tracer.renderFrame(0);
    assert.equal(display.transitionProgress.value, 0);
    queue.coverage[0] = 1;
    queue.counts[0] = 1;
    tracer.renderFrame(150);
    assert.equal(display.transitionProgress.value, 1 / target);
    tracer.renderFrame(1200);
    assert.equal(display.transitionProgress.value, 1 / target);
    assert.equal(display.useHistory.value, true);

    queue.coverage[0] = 3;
    queue.counts[0] = target;
    tracer.renderFrame(1350);
    assert.equal(display.transitionProgress.value, 1);
    assert.equal(display.useHistory.value, false);
    assert.equal(tracer.daylightHandoff, false);
  });
}

test('Byte-buffer auto exposure can keep the current daylight image on screen', () => {
  const { tracer } = makeTracer();
  const display = tracer.displayMaterial.uniforms;
  tracer.uniforms.exposure = display.exposure;
  tracer.uniforms.encodeRadiance.value = true;
  tracer.presented = true;
  tracer.scheduleFrame = () => {};

  tracer.setExposure(1);
  assert.equal(tracer.presented, true);
  assert.equal(tracer.historyPending, true);
  assert.equal(tracer.resetPending, true);
  assert.deepEqual([...tracer.pendingResetReasons], ['exposure']);
});

test('The startup preview fades once the new rays cover the image', () => {
  const { tracer } = makeTracer();
  const display = tracer.displayMaterial.uniforms;
  display.usePreview.value = true;
  tracer.tiles.queue.sampleLimit = 8;

  for (const [now, coverage] of [[0, 1], [150, 2], [300, 3]]) {
    tracer.tiles.queue.coverage[0] = coverage;
    tracer.renderFrame(now);
    assert.equal(display.transitionProgress.value, 0);
    assert.equal(display.usePreview.value, true);
  }
  tracer.renderFrame(337);
  assert.ok(display.transitionProgress.value > 0);
  tracer.hasBatch = false;
  tracer.renderFrame(480);
  assert.equal(display.transitionProgress.value, .5);
  tracer.renderFrame(660);
  assert.equal(display.transitionProgress.value, 1);
  assert.equal(display.usePreview.value, false);
});

test('Preview options leave the settled ray image in place', () => {
  const { tracer } = makeTracer();
  tracer.presented = true;
  tracer.setRasterPreview(true);
  tracer.setRasterPreview(false);
  assert.equal(tracer.resetPending, undefined);
  assert.equal(tracer.displayMaterial.uniforms.tiled.value, true);
  assert.equal(tracer.presented, true);
});

test('Settling the camera keeps the current raster texture owned by the preview', () => {
  const { tracer } = makeTracer();
  const display = tracer.displayMaterial.uniforms;
  const current = {};
  const old = {};
  let released = 0;
  tracer.raster = { releaseArchive() {}, dispose() { released++; } };
  tracer.previewFrame = { texture: old };
  tracer.presented = false;
  display.previewImage = { value: current };
  display.usePreview.value = true;
  tracer.releaseUnusedPreview();
  assert.equal(released, 0);
  assert.equal(display.previewImage.value, current);

  display.usePreview.value = false;
  tracer.releaseUnusedPreview();
  assert.equal(released, 1);
  assert.equal(display.previewImage.value, old);
});

test('The camera handoff presents partial refinements and releases its preview at three samples', () => {
  const { tracer, operations } = makeTracer();
  const display = tracer.displayMaterial.uniforms;
  const coverage = Uint8Array.of(1, 0);
  tracer.tiles.queue.coverage = coverage;
  display.usePreview.value = true;
  display.cameraPreviewSamples.value = 3;
  tracer.renderFrame(0);
  assert.deepEqual(operations.splice(0), ['trace', 'active tiles', 'fence']);
  assert.equal(display.usePreview.value, true);
  assert.equal(tracer.historyFadeStartedAt, undefined);
  coverage.set([3, 2]);
  tracer.renderFrame(150);
  assert.equal(display.usePreview.value, true);
  coverage[1] = 3;
  tracer.renderFrame(300);
  assert.equal(display.usePreview.value, false);
  assert.equal(tracer.historyFadeStartedAt, undefined);
});

test('A live fade presents more often within the existing mobile queue cadence', () => {
  const { tracer, operations } = makeTracer();
  const display = tracer.displayMaterial.uniforms;
  display.useHistory.value = true;
  tracer.tiles.queue.coverage[0] = 1;

  tracer.renderFrame(0);
  assert.equal(tracer.metrics.presents, 1);
  tracer.renderFrame(25);
  assert.equal(tracer.metrics.presents, 1);
  tracer.renderFrame(50);
  assert.equal(tracer.metrics.presents, 2);
  assert.ok(display.transitionProgress.value > 0 && display.transitionProgress.value < 0.5);
  assert.equal(operations.filter(op => op === 'trace').length, 3);
  tracer.renderFrame(165);
  assert.equal(tracer.metrics.presents, 3);
  assert.ok(display.transitionProgress.value > 0.4 && display.transitionProgress.value < 0.6);
});

test('Cached skylight follows the shade pose used by the bake', () => {
  const { tracer } = makeTracer();
  tracer.photonCache = { hasSkylight: true };
  tracer.cachedSkylightShadeBottoms = [0.5];
  tracer.uniforms.shadeBottoms = { value: [0.5] };
  tracer.uniforms.useCachedSkylight = { value: false };

  assert.equal(tracer.updateCachedSkylight(), true);
  assert.equal(tracer.uniforms.useCachedSkylight.value, true);
  assert.equal(tracer.updateCachedSkylight(), false);

  tracer.uniforms.shadeBottoms.value[0] = 0.8;
  assert.equal(tracer.updateCachedSkylight(), true);
  assert.equal(tracer.uniforms.useCachedSkylight.value, false);

  tracer.uniforms.shadeBottoms.value[0] = 0.5;
  tracer.updateCachedSkylight();
  tracer.photonCache = { hasSkylight: false };
  assert.equal(tracer.updateCachedSkylight(), true);
  assert.equal(tracer.uniforms.useCachedSkylight.value, false);
});

test('A second live update at the same camera reuses the last scene reference', () => {
  const { tracer } = makeTracer();
  Object.assign(tracer, {
    presented: true, roomLocalUpdates: true, sceneReferenceReady: true,
    sceneReferences: ['before', 'after'],
    roomUpdateMask: () => 2,
    scheduleFrame() {},
  });
  tracer.tiles.queue.coverage = Uint8Array.of(3);
  tracer.setLights([], 1);
  assert.deepEqual(tracer.sceneReferences, ['after', 'before']);
  assert.equal(tracer.roomReferenceUpdate.stage, 1);
  assert.equal(tracer.sceneReferenceReady, false);
});

test('Room reference passes apply the latest live state and yield when the camera moves', () => {
  const { tracer } = makeTracer();
  const steps = [];
  Object.assign(tracer, {
    roomLocalUpdates: true, presented: true, sceneReferences: ['old', 'new'],
    renderer: { setRenderTarget: target => steps.push(target) },
    quad: { render: () => steps.push('trace') },
    gpuQueue: { submitted: () => steps.push('fence') },
    scheduleFrame() {},
    applyLights(lights, mask) {
      this.uniforms.doorPoseBits.value = mask;
      steps.push(`apply ${lights} ${mask}`);
    },
    roomUpdateMask: () => 2,
  });
  tracer.tiles.queue.coverage = Uint8Array.of(3, 254);
  tracer.tiles.renderInfluence = () => steps.push('lighting influence');
  tracer.uniforms.tiled = { value: true };
  tracer.uniforms.radianceReference = { value: false };

  tracer.setLights('first', 1);
  tracer.renderFrame(0);
  assert.deepEqual(steps.splice(0), ['old', 'trace', 'fence']);
  tracer.setLights('latest', 2);
  tracer.renderFrame(33);
  assert.deepEqual(steps.splice(0), ['apply latest 2', 'new', 'trace', 'lighting influence', 'fence']);
  assert.equal(tracer.referencePairReady, true);
  assert.equal(tracer.roomReferenceUpdate, null);
  assert.equal(tracer.uniforms.radianceReference.value, false);

  tracer.setLights('lights only', 2);
  tracer.renderFrame(66);
  assert.deepEqual(steps.splice(0), ['apply lights only 2', 'old', 'trace', 'lighting influence', 'fence']);
  tracer.setLights('skip', 0);
  tracer.cameraMoving = true;
  assert.equal(tracer.renderRoomReferences(), false);
  assert.deepEqual(steps, ['apply skip 0']);
});

test('Lighting influence leaves the offscreen target bound until the next pass', () => {
  const targets = [];
  const reference = { textures: [{}, {}] };
  const tiles = Object.assign(Object.create(RayTiles.prototype), {
    queue: { columns: 5, rows: 1 }, uniforms: {},
    renderer: {
      getRenderTarget: () => reference,
      setRenderTarget: target => targets.push(target),
      compileAsync() {}, render() {},
    },
  });
  tiles.renderInfluence([reference, reference], undefined, 2, false);
  assert.equal(targets.at(-1), tiles.influenceTarget);
  assert.ok(!targets.includes(null));
});

test('Room coverage promotes a tile without measured light change and keeps unchanged room samples', () => {
  const pixels = Uint8Array.of(
    0, 0, 0, TILE_TOUCHES_AFFECTED_ROOM,
    72, 72, 0, TILE_TOUCHES_AFFECTED_ROOM,
    0, 0, 0, TILE_IN_UNCHANGED_ROOM,
    0, 0, 0, 0,
    32, 0, 32, TILE_TOUCHES_AFFECTED_ROOM,
  );
  const tiles = Object.assign(Object.create(RayTiles.prototype), {
    queue: { columns: 5, rows: 1 }, stats: { influenceReads: 0, influenceReadMs: 0 },
    renderer: { readRenderTargetPixels: (_target, _x, _y, _width, _height, output) => output.set(pixels) },
  });
  const background = Uint8Array.of(0, 0, 0, 0, 1);
  assert.deepEqual(tiles.readInfluence(background, true), Uint8Array.of(1, 72, 0, 0, 0));
  assert.deepEqual(tiles.retain, Uint8Array.of(0, 0, 1, 0, 0));
  assert.equal(tiles.stats.roomOnlyTiles, 1);
  assert.equal(tiles.stats.photonOnlyTiles, 1);
  assert.deepEqual(tiles.readInfluence(background, false), Uint8Array.of(0, 72, 0, 0, 0));
  assert.deepEqual(tiles.retain, new Uint8Array(5));
});

for (const doorMask of [1, 2]) {
test(`Room-local updates keep stable tiles for ${doorMask === 1 ? 'mapped' : 'unmapped'} doors`, () => {
  const { tracer } = makeTracer();
  const steps = [];
  const levelId = 'upstairs';
  const retain = Uint8Array.of(0, 1);
  const influence = Uint8Array.of(255, 0);
  Object.assign(tracer, {
    levelId, presented: true, previewType: HalfFloatType,
    appliedLights: [], previewFrame: { width: 10, height: 10 },
    roomGraph: {
      levelId, heights: [2, 4], doors: [{ bit: 1, endpoints: 6 }],
      rooms: [{ outlines: [[[0, 0], [1, 0], [1, 1], [0, 1]]] }],
    },
    renderer: { setRenderTarget() {} }, quad: { render: () => steps.push('reference') },
    scheduleFrame() {}, useCapturedHistory() {}, updateCameraUniforms() {},
    captureHistory: () => steps.push('fade history'),
    applyLights(_lights, mask) {
      this.uniforms.doorPoseBits.value = mask;
      this.refreshScene('doors');
    },
  });
  const u = tracer.uniforms;
  for (const name of ['doorPoseBits', 'roomMap', 'tiled', 'classifyRooms', 'radianceReference',
    'skyPower', 'sunPower', 'lightCount', 'adaptiveSampling']) u[name] = { value: 0 };
  for (const name of ['roomBounds', 'roomHeights']) u[name] = { value: { fromArray() {} } };
  const display = tracer.displayMaterial.uniforms;
  Object.assign(tracer.tiles, {
    queue: { coverage: Uint8Array.of(3, 0), sampleLimit: 8 }, retain,
    prepareInfluence() {},
    renderInfluence(_pair, _checkpoint, rooms, retainUnmapped) {
      assert.equal(rooms, doorMask === 1 ? 6 : 0);
      assert.equal(retainUnmapped, true);
      steps.push('room influence');
    },
    readInfluence(_background, rooms) {
      assert.equal(rooms, true);
      return influence;
    },
    start(_adaptive, _limit, _background, minSamples, order, retained) {
      assert.equal(minSamples, 1);
      assert.equal(order, influence);
      assert.equal(retained, retain);
    },
  });

  tracer.setRoomLocalUpdates(true);
  assert.equal(tracer.roomLocalUpdates, true);
  tracer.setLights([], doorMask);
  tracer.renderFrame(0);
  tracer.renderFrame(16);
  tracer.startTiles();
  assert.deepEqual(steps, ['reference', 'reference', 'room influence', 'fade history']);
  assert.equal(display.useHistory.value, true);
});
}

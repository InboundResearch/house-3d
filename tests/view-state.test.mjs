import assert from 'node:assert/strict';
import test from 'node:test';
import { initialView } from '../src/view-mode.js';
import { PerspectiveCamera, Vector3 } from 'three';
import { HouseLite } from '../src/lite-view.js';
import { perspectivePose, restorePerspectivePose, setPerspectiveFieldOfView } from '../src/camera-perspective.js';
import { readViewPose, readViewSelection, saveViewState, readResolutionMultiplier, saveResolutionMultiplier,
  readFieldOfView, saveFieldOfView, rendererFeatures } from '../src/view-state.js';

const key = 'house-view:/test/';
const pose = { position: [4, 8, 12], target: [0, 2, 1] };
const moved = { ...pose, position: [8, 9, 10] };

function installStorage(t, entries) {
  const values = new Map(entries);
  const descriptor = Object.getOwnPropertyDescriptor(globalThis, 'localStorage');
  const storage = { getItem: name => values.get(name) ?? null, setItem: (name, value) => values.set(name, value) };
  Object.defineProperty(globalThis, 'localStorage', { configurable: true, value: storage });
  t.after(() => {
    if (descriptor) Object.defineProperty(globalThis, 'localStorage', descriptor);
    else delete globalThis.localStorage;
  });
}

test('share one camera across floors and 3D views', t => {
  installStorage(t);
  saveViewState(key, 'tracer', 'upstairs', pose);
  saveViewState(key, 'lite', 'ground', moved);

  const selection = readViewSelection(key);
  assert.deepEqual(selection, { mode: 'lite', levelId: 'ground' });
  assert.equal(initialView(null, selection.mode), 'lite');
  assert.equal(initialView('tracer', selection.mode), 'tracer');
  assert.deepEqual(readViewPose(key), moved);
  assert.equal(readViewSelection('house-view:/other/'), null);
});

test('dragging across uneven floors keeps the camera and orbit point at the same relative height', async t => {
  installStorage(t);
  globalThis.HTMLElement = class {};
  globalThis.customElements = { get: () => true };
  globalThis.document = { createElement: () => ({}) };
  t.after(() => {
    delete globalThis.HTMLElement;
    delete globalThis.customElements;
    delete globalThis.document;
  });
  const { HouseViewPanel } = await import('../src/panel.js');
  const floors = [
    { id: 'basement', floorElevation: -2.5 },
    { id: 'ground', floorElevation: 0 },
    { id: 'upstairs', floorElevation: 3.25 },
  ];
  const slider = { setAttribute() {} };
  const initial = { position: [8, 9, 10], target: [1, 4, 3], fov: 56 };
  const panel = Object.assign(Object.create(HouseViewPanel.prototype), {
    manifest: { stacked_ray_view: { geometry: { floors } } },
    bindings: { default_level: 'upstairs' },
    shadowRoot: {
      querySelector: selector => selector === '.floor-slider' ? slider : { replaceChildren() {} },
      querySelectorAll: () => [],
    },
    tracer: { controls: new EventTarget(), cameraPose: () => initial },
    cameraPose: initial, viewMode: 'tracer', updateDaylight() {},
    changeFloor: t.mock.fn(function () { this.floorLights = null; }),
  });
  panel.useFloors(floors, 'tracer');
  assert.deepEqual(panel.cameraPose, initial);
  panel.floorLights = [];
  slider.valueAsNumber = 1;
  slider.oninput();
  assert.deepEqual(panel.cameraPose, { position: [8, 5.75, 10], target: [1, .75, 3], fov: 56 });
  // Cross the next tick before the previous floor has finished loading.
  slider.valueAsNumber = 0;
  slider.oninput();
  slider.ontouchend();
  slider.onchange();
  assert.equal(panel.changeFloor.mock.callCount(), 3);
  assert.deepEqual(panel.cameraPose, { position: [8, 3.25, 10], target: [1, -1.75, 3], fov: 56 });
  slider.valueAsNumber = 2;
  slider.onchange();
  assert.deepEqual(panel.cameraPose, initial);
});

test('raster floor changes preserve a zoomed overhead pose and hide the floors above', () => {
  const view = Object.assign(Object.create(HouseLite.prototype), {
    floors: new Map([['ground', {}], ['upstairs', {}]]),
    camera: new PerspectiveCamera(48), controls: { target: new Vector3(), update() {} }, draw() {},
  });
  const overhead = { position: [4, 10, 6.001], target: [4, 1, 6], fov: 48 };
  view.selectFloor(['ground'], overhead);
  assert.deepEqual(view.cameraPose(), overhead);
  assert.equal(view.floors.get('ground').visible, true);
  assert.equal(view.floors.get('upstairs').visible, false);
});

test('move a saved floor plan to ray-traced view on the same floor', t => {
  installStorage(t, [
    [key, JSON.stringify({ mode: 'plan', levelId: 'upstairs' })],
    [key + ':plan', '1.57'],
    [key + ':camera', JSON.stringify(moved)],
  ]);
  const selection = readViewSelection(key);
  assert.deepEqual(selection, { mode: 'tracer', levelId: 'upstairs' });
  assert.equal(initialView('plan', selection.mode), 'tracer');
  assert.equal(initialView('plan'), 'tracer');
  assert.deepEqual(readViewPose(key, selection), moved);
});

test('carry the last viewed floor camera forward from per-floor preferences', t => {
  const previousSelection = { mode: 'lite', levelId: 'upstairs' };
  installStorage(t, [
    [key, JSON.stringify(previousSelection)],
    [`${key}:tracer:upstairs`, JSON.stringify(pose)],
    [`${key}:lite:upstairs`, JSON.stringify(moved)],
    [`${key}:plan:upstairs`, JSON.stringify(Math.PI / 2)],
  ]);

  const selection = readViewSelection(key);
  assert.deepEqual(readViewPose(key, selection), moved);
  saveViewState(key, 'tracer', 'ground', pose);
  assert.deepEqual(readViewPose(key, selection), pose);
});

test('invalid stored values and inaccessible storage leave the default view available', t => {
  installStorage(t, [
    [key, '{"mode":"broken","levelId":"upstairs"}'],
    [`${key}:camera`, '{"position":[4,8,12],"target":[4,8,12]}'],
    [`${key}:plan`, 'Infinity'],
  ]);

  assert.equal(readViewSelection(key), null);
  assert.equal(initialView('broken', 'broken'), 'tracer');
  assert.equal(readViewPose(key), null);

  Object.defineProperty(globalThis, 'localStorage', { get: () => { throw new Error('storage denied'); } });
  assert.doesNotThrow(() => saveViewState(key, 'tracer', 'upstairs', pose));
  assert.equal(readViewPose(key), null);
  assert.equal(readViewSelection(key), null);
});


test('The ray-traced resolution defaults to 1× and persists per dashboard', t => {
  installStorage(t, [[`${key}:resolution`, '4']]);
  assert.equal(readResolutionMultiplier(key), 1);
  saveResolutionMultiplier(key, 3);
  assert.equal(readResolutionMultiplier(key), 3);
  assert.equal(readResolutionMultiplier('house-view:/other/'), 1);
});

test('The 3D field of view defaults to 48° and persists independently of the camera pose', t => {
  installStorage(t, [[`${key}:field-of-view`, '120']]);
  assert.equal(readFieldOfView(key), 48);
  saveFieldOfView(key, 56);
  saveFieldOfView(key, 90);
  assert.equal(readFieldOfView(key), 56);
  assert.equal(readFieldOfView('house-view:/other/'), 48);
});

test('Widening the lens moves the camera closer and preserves scale at the target', () => {
  const camera = new PerspectiveCamera(42, 1, .01, 150);
  const controls = { target: new Vector3(), update() {} };
  const scale = () => camera.projectionMatrix.elements[5] / camera.position.distanceTo(controls.target);
  restorePerspectivePose(camera, controls, pose);
  const before = scale();
  const distance = camera.position.distanceTo(controls.target);
  assert.equal(setPerspectiveFieldOfView(camera, controls, 48), true);
  assert(camera.position.distanceTo(controls.target) < distance);
  assert(Math.abs(scale() - before) < 1e-12);
  assert.equal(setPerspectiveFieldOfView(camera, controls, 480), false);
  const saved = perspectivePose(camera, controls);
  restorePerspectivePose(camera, controls, saved);
  assert.deepEqual(perspectivePose(camera, controls), saved);
  restorePerspectivePose(camera, controls, pose);
  assert(Math.abs(scale() - before) < 1e-12);
});

test('release renderer settings default on and allow model and panel overrides', () => {
  assert.deepEqual(Object.values(rendererFeatures()), [true, true, true, true, true]);
  assert.deepEqual(rendererFeatures(
    { progressiveCamera: false, guidedSkylight: false, showCeilingUndersides: 'false' },
    { guidedSkylight: true, cachedSkylight: false },
  ), {
    progressiveCamera: false, showCeilingUndersides: true, roomLocalUpdates: true,
    guidedSkylight: true, cachedSkylight: false,
  });
});

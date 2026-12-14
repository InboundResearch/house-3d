import assert from 'node:assert/strict';
import test from 'node:test';
import { watchViewActivity } from '../src/view-activity.js';
import { GraphicsContextError } from '../src/webgl.js';

test('rendering requires a visible page and a nonempty viewport intersection', async t => {
  const document = new EventTarget();
  document.hidden = false;
  const window = new EventTarget();
  let intersect;
  class IntersectionObserver {
    constructor(callback) { intersect = callback; }
    observe() {}
    disconnect() { intersect = null; }
  }
  const originals = Object.fromEntries(['document', 'window', 'IntersectionObserver'].map(
    key => [key, Object.getOwnPropertyDescriptor(globalThis, key)],
  ));
  Object.assign(globalThis, { document, window, IntersectionObserver });
  const transitions = [];
  const activity = watchViewActivity({}, active => transitions.push(active));
  t.after(() => {
    activity.dispose();
    for (const [key, descriptor] of Object.entries(originals)) {
      if (descriptor) Object.defineProperty(globalThis, key, descriptor);
      else delete globalThis[key];
    }
  });

  const intersection = width => intersect([{
    isIntersecting: true, intersectionRect: { width, height: 100 },
  }]);

  let resumed = false;
  const wait = activity.whenActive(new AbortController().signal).then(() => { resumed = true; });
  intersection(0);
  await Promise.resolve();
  assert.equal(resumed, false);
  intersection(100);
  await wait;
  assert.deepEqual(transitions, [false, true]);

  document.hidden = true;
  document.dispatchEvent(new Event('visibilitychange'));
  window.dispatchEvent(new Event('pagehide'));
  document.hidden = false;
  document.dispatchEvent(new Event('visibilitychange'));
  assert.deepEqual(transitions, [false, true, false]);

  const abort = new AbortController();
  const cancelled = activity.whenActive(abort.signal);
  abort.abort();
  await cancelled;
  window.dispatchEvent(new Event('pageshow'));
  intersection(0);
  assert.deepEqual(transitions, [false, true, false, true, false]);
});

test('a long pause disposes the ray tracer and resumes its camera on the same floor', async t => {
  // Import the panel without registering a custom element in a browser.
  globalThis.HTMLElement = class {};
  globalThis.customElements = { get: () => true };
  const storage = Object.getOwnPropertyDescriptor(globalThis, 'localStorage');
  Object.defineProperty(globalThis, 'localStorage', { configurable: true, value: null });
  t.after(() => {
    delete globalThis.HTMLElement;
    delete globalThis.customElements;
    if (storage) Object.defineProperty(globalThis, 'localStorage', storage);
    else delete globalThis.localStorage;
  });
  const { HouseViewPanel } = await import('../src/panel.js');
  t.mock.timers.enable({ apis: ['Date', 'setTimeout'] });
  const cameraPose = { position: [7, 8, 9], target: [1, 2, 3] };

  function loadedPanel() {
    const panel = Object.create(HouseViewPanel.prototype);
    const tracer = {
      setActive: t.mock.fn(),
      queueSceneUpdate: t.mock.fn(),
      dispose: t.mock.fn(),
      cameraPose: () => cameraPose,
    };
    Object.assign(panel, { renderActive: true, viewMode: 'tracer', levelId: 'upstairs',
      floorLights: [], viewAbort: new AbortController(), tracer, generation: 1,
      updateFromHass: t.mock.fn(), changeView: t.mock.fn() });
    return { panel, tracer };
  }

  const { panel, tracer } = loadedPanel();
  panel.setViewActive(false);
  assert.deepEqual(tracer.setActive.mock.calls[0].arguments, [false]);
  t.mock.timers.tick(60_000);
  panel.setViewActive(true);
  assert.equal(tracer.queueSceneUpdate.mock.callCount(), 1);
  assert.equal(panel.updateFromHass.mock.callCount(), 0);
  tracer.queueSceneUpdate.mock.calls[0].arguments[0]();
  assert.equal(panel.updateFromHass.mock.callCount(), 1);
  t.mock.timers.tick(180_000);
  assert.equal(panel.tracer, tracer);
  assert.equal(tracer.dispose.mock.callCount(), 0);
  assert.equal(panel.changeView.mock.callCount(), 0);

  panel.setViewActive(false);
  t.mock.timers.tick(180_000);
  assert.equal(panel.tracer, null);
  assert.equal(tracer.dispose.mock.callCount(), 1);
  assert.equal(panel.viewAbort.signal.aborted, true);
  assert.equal(panel.levelId, 'upstairs');
  assert.equal(panel.changeView.mock.callCount(), 0);
  panel.setViewActive(true);
  assert.deepEqual(panel.cameraPose, cameraPose);
  assert.deepEqual(panel.changeView.mock.calls[0].arguments, ['tracer']);

  const frozen = loadedPanel();
  frozen.panel.setViewActive(false);
  // A tab can become visible after its deadline before the timer is serviced.
  t.mock.timers.setTime(Date.now() + 180_001);
  frozen.panel.setViewActive(true);
  assert.equal(frozen.tracer.dispose.mock.callCount(), 1);
  assert.deepEqual(frozen.panel.cameraPose, cameraPose);
  assert.deepEqual(frozen.panel.changeView.mock.calls[0].arguments, ['tracer']);
});

test('Graphics failure leaves a persistent error and waits for a manual restart', async t => {
  globalThis.HTMLElement = class {};
  globalThis.customElements = { get: () => true };
  t.after(() => {
    delete globalThis.HTMLElement;
    delete globalThis.customElements;
  });
  const { HouseViewPanel } = await import('../src/panel.js');
  t.mock.timers.enable({ apis: ['Date', 'setTimeout'] });
  const errorStyle = t.mock.fn();
  const loading = { hidden: true, classList: { add: errorStyle } };
  const elements = {
    '.loading': loading, '.reset-graphics': { hidden: true }, '.view-options': { open: true },
    '.floor-slider': { disabled: false }, '.floor-control': { hidden: false },
  };
  const failure = new GraphicsContextError('The browser could not start WebGL 2.');
  const consoleError = t.mock.method(console, 'error', () => {});
  for (const [mode, failureType] of [['tracer', 'context lost'], ['tracer', 'startup'], ['lite', 'startup']]) {
    const dispose = t.mock.fn();
    const panel = Object.assign(Object.create(HouseViewPanel.prototype), {
      viewMode: mode, renderActive: true, generation: 1, viewAbort: new AbortController(), mobile: true,
      tracer: failureType === 'context lost' ? { dispose, recordDiagnostics() {} } : null,
      shadowRoot: { querySelector: key => elements[key], querySelectorAll: () => [] },
      updateFromHass() {},
      changeView: t.mock.fn(),
    });

    if (failureType === 'context lost') {
      panel.handleContextChange(true, 1);
      assert.equal(dispose.mock.callCount(), 1);
    } else {
      panel.handleViewError(failure, 1);
    }
    assert.equal(panel.viewAbort.signal.aborted, true);
    assert.equal(loading.hidden, false);
    assert.equal(loading.textContent, failureType === 'context lost' ? 'The graphics context stopped.' : failure.message);
    assert.equal(elements['.view-options'].open, false);
    assert.equal(elements['.floor-control'].hidden, true);
    assert.equal(elements['.reset-graphics'].hidden, false);

    panel.handleContextChange(false, 1);
    panel.setViewActive(false);
    t.mock.timers.tick(200_000);
    panel.setViewActive(true);
    t.mock.timers.tick(60_000);
    assert.equal(panel.changeView.mock.callCount(), 0);
    assert.equal(panel.viewMode, mode);
    assert.equal(loading.hidden, false);
  }
  assert.equal(errorStyle.mock.callCount(), 3);
  assert.equal(consoleError.mock.callCount(), 3);
});

test('Manual graphics restart disposes first and rebuilds the same renderer after a short wait', async t => {
  globalThis.HTMLElement = class {};
  globalThis.customElements = { get: () => true };
  t.after(() => {
    delete globalThis.HTMLElement;
    delete globalThis.customElements;
  });
  const { HouseViewPanel } = await import('../src/panel.js');
  t.mock.timers.enable({ apis: ['Date', 'setTimeout'] });
  const loading = { classList: { remove() {} } };
  const button = { hidden: false };
  const elements = {
    '.loading': loading, '.reset-graphics': button, '.view-select': {}, '.floor-slider': {}, '.floor-control': {},
  };
  const dispose = t.mock.fn();
  const startTracer = t.mock.fn();
  const camera = { position: [3, 4, 5], target: [1, 1, 1] };
  const panel = Object.assign(Object.create(HouseViewPanel.prototype), {
    tracer: { dispose, cameraPose: () => camera }, viewMode: 'tracer', levelId: 'upstairs',
    generation: 1, floorLights: [], resolutionMultiplier: 3,
    shadowRoot: { querySelector: key => elements[key], querySelectorAll: () => [] },
    activity: { whenActive: async () => {} }, updateViewNotice() {}, startTracer,
  });
  const restart = panel.reloadGraphics();
  assert.equal(dispose.mock.callCount(), 1);
  assert.equal(startTracer.mock.callCount(), 0);
  assert.equal(loading.textContent, 'Restarting graphics…');
  assert.equal(button.hidden, true);
  assert.equal(panel.levelId, 'upstairs');
  assert.equal(panel.resolutionMultiplier, 3);
  assert.equal(panel.cameraPose, camera);
  assert.equal(panel.conservativeTracer, true);
  t.mock.timers.tick(749);
  assert.equal(startTracer.mock.callCount(), 0);
  t.mock.timers.tick(1);
  await restart;
  assert.deepEqual(startTracer.mock.calls[0].arguments, [2]);
});

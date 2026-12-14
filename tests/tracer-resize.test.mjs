import assert from 'node:assert/strict';
import test from 'node:test';
import { HouseTracer } from '../src/tracer.js';

test('Mobile resize coalesces intermediate sizes and waits for the GPU fence', t => {
  let now = 0;
  t.mock.method(performance, 'now', () => now);
  const frames = [];
  globalThis.requestAnimationFrame = callback => frames.push(callback);
  globalThis.document = { hidden: false };
  t.after(() => {
    delete globalThis.requestAnimationFrame;
    delete globalThis.document;
  });

  let ready = false;
  const tracer = Object.assign(Object.create(HouseTracer.prototype), {
    active: true, mobile: true, geometry: {},
    container: { clientWidth: 430, clientHeight: 932 },
    viewportWidth: 430, viewportHeight: 932, resolutionMultiplier: 1, appliedResolution: 1,
    graphics: { checkLoss: () => false },
    gpuQueue: { ready: () => ready },
    tiles: { queue: { active: 0 } },
    applyResize: t.mock.fn(),
    renderFrame: t.mock.fn(),
    onError(error) { throw error; },
  });
  tracer.container.clientWidth = 558;
  tracer.resize();
  now = 60;
  tracer.container.clientWidth = 932;
  tracer.container.clientHeight = 430;
  tracer.resize();
  assert.equal(frames.length, 1);
  ready = true;
  frames.shift()();
  assert.equal(tracer.applyResize.mock.callCount(), 0);
  assert.equal(tracer.renderFrame.mock.callCount(), 0);
  ready = false;
  now = 200;
  frames.shift()();
  assert.equal(tracer.applyResize.mock.callCount(), 0);
  ready = true;
  frames.shift()();
  assert.deepEqual(tracer.applyResize.mock.calls[0].arguments, [{ width: 932, height: 430, multiplier: 1 }]);
  assert.equal(tracer.applyResize.mock.callCount(), 1);
  assert.equal(tracer.renderFrame.mock.callCount(), 1);
  assert.equal(frames.length, 0);
});

test('Resuming the tracer checks for context loss before scheduling work', t => {
  const steps = [];
  let lost = false;
  const tracer = Object.assign(Object.create(HouseTracer.prototype), {
    active: false,
    gpuQueue: { resume: () => steps.push('resume GPU') },
    graphics: { checkLoss() { steps.push('check context'); return lost; } },
    recordDiagnostics: t.mock.fn(),
    resize: () => steps.push('resize'),
    scheduleFrame: () => steps.push('schedule'),
  });
  tracer.setActive(true);
  assert.deepEqual(steps, ['resume GPU', 'check context', 'resize', 'schedule']);

  tracer.active = false;
  lost = true;
  steps.length = 0;
  tracer.setActive(true);
  assert.deepEqual(steps, ['resume GPU', 'check context']);
});

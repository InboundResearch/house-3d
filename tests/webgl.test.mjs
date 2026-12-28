import assert from 'node:assert/strict';
import { test } from 'node:test';
import { createHouseRenderer, GraphicsContextError, limitGraphicsQueue, watchGraphicsContext } from '../src/webgl.js';

function withContext(context, run, browserStatus) {
  const document = globalThis.document;
  const canvas = new EventTarget();
  canvas.getContext = (api, attributes) => {
    assert.equal(api, 'webgl2');
    assert.equal(attributes.powerPreference, undefined);
    assert.equal(attributes.alpha, false);
    if (browserStatus) {
      const event = new Event('webglcontextcreationerror');
      Object.defineProperty(event, 'statusMessage', { value: browserStatus });
      canvas.dispatchEvent(event);
    }
    return context;
  };
  globalThis.document = {
    createElement: () => canvas,
  };
  try {
    run();
  } finally {
    if (document === undefined) delete globalThis.document;
    else globalThis.document = document;
  }
}

test('An unavailable WebGL context produces a recoverable graphics error', () => {
  withContext(null, () => assert.throws(() => createHouseRenderer(), {
    message: 'The browser could not start WebGL 2.',
    graphicsStartup: { reason: 'context-unavailable', browserStatus: 'GPU process unavailable' },
  }), 'GPU process unavailable');
});

test('An already-lost default context retries with high-performance on a fresh canvas', t => {
  const contexts = [{ isContextLost: () => true }, null];
  const requests = [];
  const createElement = t.mock.fn(() => {
    const canvas = new EventTarget();
    canvas.getContext = (api, attributes) => {
      requests.push({ canvas, api, attributes });
      return contexts.shift();
    };
    return canvas;
  });
  const document = globalThis.document;
  globalThis.document = { createElement };
  try {
    assert.throws(() => createHouseRenderer(true), {
      graphicsStartup: { reason: 'context-unavailable', browserStatus: undefined },
    });
  } finally {
    if (document === undefined) delete globalThis.document;
    else globalThis.document = document;
  }
  assert.deepEqual(requests.map(({ api, attributes }) => [api, attributes]), [
    ['webgl2', { alpha: false, antialias: true }],
    ['webgl2', { alpha: false, antialias: true, powerPreference: 'high-performance' }],
  ]);
  assert.notEqual(requests[0].canvas, requests[1].canvas);
});

test('A context with missing shader precision is released before renderer construction', () => {
  let released = false;
  const context = {
    isContextLost: () => false,
    getContextAttributes: () => ({ alpha: true }),
    getShaderPrecisionFormat: () => null,
    getExtension: name => name === 'WEBGL_lose_context'
      ? { loseContext: () => { released = true; } } : null,
  };
  withContext(context, () => assert.throws(() => createHouseRenderer(), {
    graphicsStartup: { reason: 'missing-vertex-precision', browserStatus: undefined },
  }));
  assert.equal(released, true);
});

test('A lost WebGL context permits browser restoration on the same canvas', () => {
  const canvas = new EventTarget();
  const reports = [];
  const graphics = watchGraphicsContext(canvas, { isContextLost: () => false }, lost => reports.push(lost));
  const lost = new Event('webglcontextlost', { cancelable: true });
  canvas.dispatchEvent(lost);
  assert.equal(lost.defaultPrevented, true);
  assert.equal(graphics.lost, true);
  canvas.dispatchEvent(new Event('webglcontextrestored'));
  assert.equal(graphics.lost, false);
  graphics.dispose();
  canvas.dispatchEvent(lost);
  assert.deepEqual(reports, [true, false]);
});

test('The first context-lost event passes the browser status message to diagnostics', () => {
  const canvas = new EventTarget();
  const reports = [];
  watchGraphicsContext(canvas, {}, (lost, reason) => reports.push({ lost, reason }));
  const event = new Event('webglcontextlost', { cancelable: true });
  Object.defineProperty(event, 'statusMessage', { value: 'GPU process exited' });
  canvas.dispatchEvent(event);
  assert.deepEqual(reports, [{ lost: true, reason: 'GPU process exited' }]);
});

test('A context that fails before WebKit broadcasts loss reports the failure once', () => {
  const canvas = new EventTarget();
  const reports = [];
  let contextLost = false;
  const graphics = watchGraphicsContext(canvas, { isContextLost: () => contextLost }, lost => reports.push(lost));
  assert.equal(graphics.checkLoss(), false);
  contextLost = true;
  assert.equal(graphics.checkLoss(), true);
  const event = new Event('webglcontextlost', { cancelable: true });
  canvas.dispatchEvent(event);
  assert.equal(event.defaultPrevented, true);
  assert.deepEqual(reports, [true]);
  graphics.dispose();
});

test('The mobile draw queue waits without blocking and releases old fences', t => {
  let now = 0;
  t.mock.method(performance, 'now', () => now);
  const fence = {};
  const released = [];
  let flushed = 0;
  let status;
  const gl = {
    SYNC_GPU_COMMANDS_COMPLETE: 1, TIMEOUT_EXPIRED: 2, WAIT_FAILED: 3, CONDITION_SATISFIED: 4,
    isContextLost: () => false,
    fenceSync: (...args) => {
      assert.deepEqual(args, [gl.SYNC_GPU_COMMANDS_COMPLETE, 0]);
      return fence;
    },
    flush: () => flushed++,
    clientWaitSync: (...args) => {
      assert.deepEqual(args, [fence, 0, 0]);
      return status;
    },
    deleteSync: sync => released.push(sync),
  };
  const queue = limitGraphicsQueue(gl);
  const completed = t.mock.fn();
  assert.equal(queue.ready(), true);
  queue.submitted(completed);
  assert.equal(flushed, 1);
  status = gl.TIMEOUT_EXPIRED;
  assert.equal(queue.ready(), false);
  assert.equal(released.length, 0);
  status = gl.CONDITION_SATISFIED;
  now = 15;
  assert.equal(queue.ready(), true);
  assert.deepEqual(released, [fence]);
  assert.deepEqual(completed.mock.calls.map(call => call.arguments), [[15]]);
  queue.submitted(completed);
  status = gl.TIMEOUT_EXPIRED;
  now = 4016;
  assert.throws(() => queue.ready(), GraphicsContextError);
  assert.equal(queue.stats.stallWaitMs, 4001);
  assert.equal(queue.pending, false);
  queue.submitted(completed);
  queue.reset();
  assert.equal(queue.ready(), true);
  assert.equal(completed.mock.callCount(), 1);
  assert.deepEqual(released, [fence, fence, fence]);
});

test('A rejected fence keeps a live WebGL context drawing at a paced rate', t => {
  let now = 0;
  t.mock.method(performance, 'now', () => now);
  const fence = {};
  for (const initialFence of [null, fence]) {
    const fenceSync = t.mock.fn(() => initialFence);
    const gl = {
      isContextLost: () => false, fenceSync, flush() {}, deleteSync() {},
      WAIT_FAILED: 1, TIMEOUT_EXPIRED: 2, clientWaitSync: () => 1,
    };
    const queue = limitGraphicsQueue(gl);
    queue.submitted();
    assert.equal(queue.ready(), false);
    assert.equal(queue.paced, true);
    assert.equal(queue.pending, false);
    now += 79;
    assert.equal(queue.ready(), false);
    now += 1;
    assert.equal(queue.ready(), true);
    queue.submitted();
    assert.equal(queue.ready(), false);
    assert.equal(fenceSync.mock.callCount(), 1);
  }
});

function runningQueue(t, tracePasses = true) {
  let id = 0;
  const gl = {
    SYNC_GPU_COMMANDS_COMPLETE: 1, TIMEOUT_EXPIRED: 2, WAIT_FAILED: 3, ALREADY_SIGNALED: 4,
    isContextLost: () => false, fenceSync: () => ++id,
    flush: t.mock.fn(), deleteSync: t.mock.fn(), clientWaitSync: () => gl.ALREADY_SIGNALED,
  };
  const queue = limitGraphicsQueue(gl, 0, { tracePasses });
  queue.submitted();
  assert.equal(queue.ready(), true);
  return { gl, queue };
}

test('A late failed wait must confirm the same GPU work before the next draw', t => {
  const { gl, queue } = runningQueue(t);
  const complete = t.mock.fn();
  queue.beginPass('direct-ray-draw');
  queue.checkpoint('direct-ray-draw');
  queue.submitted(complete);
  gl.clientWaitSync = id => id === 3 ? gl.WAIT_FAILED : gl.ALREADY_SIGNALED;
  assert.equal(queue.ready(), false);
  assert.equal(queue.paced, false);
  assert.equal(queue.pending, true);
  assert.equal(complete.mock.callCount(), 0);
  assert.equal(gl.flush.mock.callCount(), 3);
  assert.equal(queue.ready(), true);
  assert.equal(complete.mock.callCount(), 1);
  assert.equal(queue.stats.lastCompletedBatch.batch, 2);
  assert.equal(queue.stats.completions, 2);
  assert.equal(queue.stats.released, queue.stats.fences);
  assert.equal(queue.stats.fenceRetries, 1);
  assert.equal(queue.stats.passFailure, undefined);
});

test('A second failed wait ends the failed batch without issuing unfenced draws', t => {
  const { gl, queue } = runningQueue(t);
  queue.beginPass('ray-draw');
  queue.checkpoint('ray-draw');
  queue.submitted();
  gl.clientWaitSync = () => gl.WAIT_FAILED;
  assert.equal(queue.ready(), false);
  assert.throws(() => queue.ready(), GraphicsContextError);
  queue.captureFailure('context-lost');
  assert.equal(queue.stats.passFailure.reason, 'fence-wait-failed');
  assert.equal(queue.stats.passFailure.batch, 2);
  assert.equal(queue.stats.passFailure.firstUnconfirmedPass, 'ray-draw');
  assert.equal(queue.stats.fenceTrace.terminalPoll.finalFence, 'wait-failed');
  assert.equal(queue.stats.released, queue.stats.fences);
  assert.equal(queue.paced, false);
});

test('A replacement fence keeps the original deadline with tracing off', t => {
  let now = 0;
  t.mock.method(performance, 'now', () => now);
  const { gl, queue } = runningQueue(t, false);
  queue.submitted();
  now = 3900;
  gl.clientWaitSync = () => gl.WAIT_FAILED;
  assert.equal(queue.ready(), false);
  now = 4010;
  gl.clientWaitSync = () => gl.TIMEOUT_EXPIRED;
  assert.throws(() => queue.ready(), GraphicsContextError);
  assert.equal(queue.stats.passFailure.reason, 'fence-timeout');
  assert.equal(queue.stats.stallWaitMs, 4010);
});

test('Losing fence support mid-session preserves the untracked pass', t => {
  const { gl, queue } = runningQueue(t);
  queue.beginPass('ray-draw');
  queue.checkpoint('ray-draw');
  gl.fenceSync = () => null;
  assert.throws(() => queue.submitted(), GraphicsContextError);
  assert.equal(queue.stats.passFailure.reason, 'fence-unavailable');
  assert.equal(queue.stats.passFailure.firstUnconfirmedPass, 'ray-draw');
  assert.equal(queue.stats.passFailure.batch, 2);
  assert.equal(queue.pending, false);
  assert.equal(queue.paced, false);
  assert.equal(gl.deleteSync.mock.callCount(), 2);
});

test('Mobile draw pacing and stall timing count only time spent active', t => {
  let now = 0;
  t.mock.method(performance, 'now', () => now);
  const gl = {
    SYNC_GPU_COMMANDS_COMPLETE: 1, TIMEOUT_EXPIRED: 2, WAIT_FAILED: 3,
    fenceSync: () => ({}), flush() {}, deleteSync() {}, clientWaitSync: t.mock.fn(() => 2),
    isContextLost: () => false,
  };
  const queue = limitGraphicsQueue(gl, 1000 / 30);
  queue.submitted();
  now = 32;
  assert.equal(queue.ready(), false);
  assert.equal(gl.clientWaitSync.mock.callCount(), 0);
  now = 34;
  assert.equal(queue.ready(), false);
  assert.equal(gl.clientWaitSync.mock.callCount(), 1);

  queue.pause();
  now += 90_000;
  queue.resume();
  assert.equal(queue.ready(), false);
  now += 3967;
  assert.throws(() => queue.ready(), GraphicsContextError);
  assert.deepEqual(queue.stats.passFailure, {
    reason: 'fence-timeout', contextLost: false, submitted: true, waitMs: 4001,
  });
});

test('GPU checkpoints distinguish completed passes from a timed-out submission', t => {
  let now = 0;
  t.mock.method(performance, 'now', () => now);
  const ray = {}, convergence = {}, final = {};
  let nextFences = [ray, final, ray, convergence, final];
  const released = [];
  const gl = {
    SYNC_GPU_COMMANDS_COMPLETE: 1, TIMEOUT_EXPIRED: 2, WAIT_FAILED: 3, ALREADY_SIGNALED: 4,
    isContextLost: () => false,
    fenceSync: () => nextFences.shift(),
    flush() {},
    clientWaitSync: t.mock.fn(() => gl.ALREADY_SIGNALED),
    deleteSync: sync => released.push(sync),
  };
  const queue = limitGraphicsQueue(gl, 0, { tracePasses: true });
  queue.checkpoint('ray-draw');
  queue.submitted();
  now = 50;
  assert.equal(queue.ready(), true);
  assert.deepEqual(gl.clientWaitSync.mock.calls.map(call => call.arguments), [[final, 0, 0]]);
  assert.deepEqual(released, [ray, final]);

  gl.clientWaitSync.mock.mockImplementation(sync => sync === ray ? gl.ALREADY_SIGNALED : gl.TIMEOUT_EXPIRED);
  queue.checkpoint('ray-draw');
  queue.checkpoint('convergence-draw');
  queue.submitted();
  now = 299;
  assert.equal(queue.ready(), false);
  assert.equal(queue.stats.fenceTrace, undefined);
  now = 300;
  assert.equal(queue.ready(), false);
  const passes = [{ pass: 'ray-draw', status: 'signaled' }, { pass: 'convergence-draw', status: 'pending' }];
  const trace = { contextLost: false, finalFence: 'pending', passes };
  const firstSlowPoll = { waitedMs: 250, ...trace };
  const slowStats = queue.stats;
  now = 4050;
  assert.throws(() => queue.ready(), GraphicsContextError);
  assert.deepEqual(slowStats.fenceTrace, { submission: 2, firstSlowPoll });
  assert.deepEqual(queue.stats.fenceTrace, {
    submission: 2, firstSlowPoll, terminalPoll: { waitedMs: 4000, ...trace },
  });
  assert.deepEqual(released, [ray, final, ray, convergence, final]);
  assert.equal(queue.stats.completions, 1);
  assert.equal(queue.stats.pending, false);
});

test('Mobile ray batches leave time idle after completion even when submission pacing has elapsed', t => {
  let now = 0;
  t.mock.method(performance, 'now', () => now);
  const fence = {};
  const gl = {
    SYNC_GPU_COMMANDS_COMPLETE: 1, ALREADY_SIGNALED: 2,
    fenceSync: () => fence, clientWaitSync: () => 2, deleteSync() {}, flush() {},
  };
  const queue = limitGraphicsQueue(gl, 33, { sampleCooldownMs: 50 });
  const completed = t.mock.fn();
  queue.submitted(completed);
  now = 49;
  assert.equal(queue.ready(), false);
  assert.equal(queue.pending, false);
  assert.deepEqual(completed.mock.calls[0].arguments, [49]);
  now = 98;
  assert.equal(queue.ready(), false);
  now = 99;
  assert.equal(queue.ready(), true);

  queue.submitted();
  now = 148;
  assert.equal(queue.ready(), true);
  assert.equal(queue.stats.sampleCooldownMs, 50);
  assert.equal(queue.stats.sampleCooldowns, 1);
});

test('A context loss preserves the last observed pass fences before the queue is reset', () => {
  let lost = false, id = 0, polls = 0;
  const gl = {
    SYNC_GPU_COMMANDS_COMPLETE: 1, TIMEOUT_EXPIRED: 2, ALREADY_SIGNALED: 4,
    isContextLost: () => lost,
    fenceSync: () => ++id,
    flush() {},
    deleteSync() {},
    clientWaitSync(sync) {
      assert.equal(lost, false, 'GL fences cannot be queried after loss');
      polls++;
      return sync === 1 ? gl.ALREADY_SIGNALED : gl.TIMEOUT_EXPIRED;
    },
  };
  const queue = limitGraphicsQueue(gl);
  assert.equal(queue.beginPass, undefined);
  queue.setPassTracing(true);
  for (const name of ['direct-ray-draw', 'ray-draw', 'display']) {
    queue.beginPass(name);
    queue.checkpoint(name);
  }
  queue.beginPass('canvas-copy');
  queue.checkpoint('canvas-copy', true);
  queue.submitted();
  assert.equal(queue.ready(), false);
  assert.equal(polls, 4);
  lost = true;
  queue.captureFailure('context-lost');
  queue.reset();
  const failure = queue.stats.passFailure;
  assert.equal(failure.contextLost, true);
  assert.equal(failure.batch, 1);
  assert.equal(failure.lastConfirmedPass, 'direct-ray-draw');
  assert.equal(failure.firstUnconfirmedPass, 'ray-draw');
  assert.deepEqual(failure.unconfirmedPasses, [
    { pass: 'ray-draw', status: 'pending' }, { pass: 'display', status: 'pending' },
  ]);
  assert.deepEqual(failure.passes.at(-1), { pass: 'canvas-copy', status: 'returned' });
});

test('A lost context during dispatch preserves the pass started before submission', () => {
  let lost = false;
  const queue = limitGraphicsQueue({ isContextLost: () => lost }, 0, { tracePasses: true });
  queue.beginPass('radiance-history-capture');
  lost = true;
  queue.checkpoint('radiance-history-capture');
  queue.beginPass('radiance-reference-before');
  const failure = queue.stats.passFailure;
  assert.equal(failure.submitted, false);
  assert.equal(failure.lastConfirmedPass, undefined);
  assert.deepEqual(failure.passes, [{ pass: 'radiance-history-capture', status: 'started' }]);
});

test('Expedited sampling still waits for its fence and the following submission resumes pacing', t => {
  let now = 0;
  t.mock.method(performance, 'now', () => now);
  const gl = {
    TIMEOUT_EXPIRED: 1, ALREADY_SIGNALED: 2, fenceSync: () => ({}),
    clientWaitSync: t.mock.fn(() => 1), deleteSync() {}, flush() {},
  };
  const queue = limitGraphicsQueue(gl, 33, { sampleCooldownMs: 20 });
  const completed = t.mock.fn();
  queue.submitted(completed, true);
  now = 8;
  assert.equal(queue.ready(), false);
  assert.equal(queue.pending, true);
  assert.equal(gl.clientWaitSync.mock.callCount(), 1);
  assert.equal(completed.mock.callCount(), 0);

  gl.clientWaitSync.mock.mockImplementation(() => gl.ALREADY_SIGNALED);
  now = 16;
  assert.equal(queue.ready(), true);
  assert.deepEqual(completed.mock.calls[0].arguments, [16]);
  assert.equal(queue.pending, false);

  queue.submitted(completed);
  now = 48;
  assert.equal(queue.ready(), false);
  assert.equal(gl.clientWaitSync.mock.callCount(), 2);
  now = 49;
  assert.equal(queue.ready(), false);
  assert.equal(queue.pending, false);
  assert.equal(gl.clientWaitSync.mock.callCount(), 3);
  now = 69;
  assert.equal(queue.ready(), true);
});

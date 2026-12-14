import assert from 'node:assert/strict';
import { test } from 'node:test';
import { RenderDiagnostics } from '../src/render-diagnostics.js';

test('Renderer diagnostics sample every five seconds and retain a bounded report across reloads', t => {
  const stored = new Map();
  const original = Object.getOwnPropertyDescriptor(globalThis, 'localStorage');
  Object.defineProperty(globalThis, 'localStorage', { configurable: true, value: {
    getItem: key => stored.get(key) ?? null,
    setItem: (key, value) => stored.set(key, value),
  } });
  t.after(() => {
    if (original) Object.defineProperty(globalThis, 'localStorage', original);
    else delete globalThis.localStorage;
  });
  let time = 0;
  t.mock.method(performance, 'now', () => time);
  const d = new RenderDiagnostics('test');
  const snapshot = t.mock.fn(() => ({ textures: 5, batches: 3 }));
  d.tick(snapshot);
  time += 4_999;
  d.tick(snapshot);
  assert.equal(snapshot.mock.callCount(), 1);
  time += 1;
  d.tick(snapshot);
  assert.equal(snapshot.mock.callCount(), 2);
  for (let i = 0; i < 200; i++) {
    time += 5_000;
    d.tick(snapshot);
  }
  d.record('context-lost', () => ({ ...snapshot(), gpuQueue: { passFailure: {
    firstUnconfirmedPass: 'ray-draw', unconfirmedPasses: [{ pass: 'ray-draw', status: 'pending' }],
  } } }));
  const report = new RenderDiagnostics('test').report();
  assert.equal(report.samples.length, 144);
  assert.equal(report.samples.at(-1).event, 'context-lost');
  assert.equal(report.samples.at(-1).textures, 5);
  assert.equal(report.graphicsFailures.at(-1).firstUnconfirmedPass, 'ray-draw');
  for (let i = 0; i < 150; i++) {
    time += 5_000;
    d.tick(snapshot);
  }
  const later = new RenderDiagnostics('test').report();
  assert.equal(later.samples.some(sample => sample.event === 'context-lost'), false);
  assert.equal(later.graphicsFailures.at(-1).firstUnconfirmedPass, 'ray-draw');
});

test('Ray test results retain the latest run per preset for the active model and build', () => {
  const diagnostics = new RenderDiagnostics('ray-test', '93');
  diagnostics.modelRevision = 'current';
  const entry = (at, session, rayTest, event, fields = {}) => ({
    at, session, rayTest, event, build: '93', modelRevision: 'current', ...fields,
  });
  diagnostics.samples = [
    entry(1, 1, 'baseline', 'error'),
    entry(2, 2, 'fixed', 'start'),
    entry(3, 2, 'fixed', 'sample'),
    entry(4, 2, 'fixed', 'sample'),
    entry(5, 3, 'baseline', 'start'),
    entry(6, 3, 'baseline', 'error'),
    entry(7, 3, 'baseline', 'dispose'),
    entry(8, 4, 'baseline', 'error', { modelRevision: 'previous' }),
    entry(9, 5, 'fixed', 'error', { build: '92' }),
    entry(10, 6, undefined, 'error'),
  ];
  assert.deepEqual(diagnostics.report({ testsOnly: true }).samples.map(sample => sample.at), [2, 4, 5, 6]);
  assert.equal(diagnostics.report().samples.length, 10);
});

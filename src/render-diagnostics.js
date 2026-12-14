const INTERVAL_MS = 5_000;
const MAX_ROWS = 144;
const MAX_GRAPHICS_FAILURES = 8;

export class RenderDiagnostics {
  constructor(key, build) {
    this.key = key;
    this.build = build;
    this.session = Date.now();
    this.nextSample = 0;
    this.samples = [];
    this.graphicsFailures = [];
    try {
      const saved = JSON.parse(localStorage.getItem(key));
      if (Array.isArray(saved)) this.samples = saved.slice(-MAX_ROWS);
      const failures = JSON.parse(localStorage.getItem(`${key}:graphics-failures`));
      if (Array.isArray(failures)) this.graphicsFailures = failures.slice(-MAX_GRAPHICS_FAILURES);
    } catch {
      // The report still works for this session when storage is unavailable.
    }
  }

  tick(snapshot) {
    if (performance.now() >= this.nextSample) this.record('sample', snapshot);
  }

  record(event, snapshot, detail) {
    this.nextSample = performance.now() + INTERVAL_MS;
    const sample = {
      at: Date.now(), session: this.session, event, build: this.build,
      modelRevision: this.modelRevision, rayMode: this.rayMode, rayTest: this.rayTest, ...snapshot(), detail,
    };
    this.samples.push(sample);
    if (this.samples.length > MAX_ROWS) this.samples.shift();
    const graphicsFailure = (event === 'context-lost' || event === 'error') && sample.gpuQueue?.passFailure;
    if (graphicsFailure) {
      const { at, session, build, modelRevision, width, height, lastReset, lastSubmission } = sample;
      this.graphicsFailures.push({ at, session, build, modelRevision, event, detail, width, height,
        lastReset, lastSubmission, ...graphicsFailure });
      if (this.graphicsFailures.length > MAX_GRAPHICS_FAILURES) this.graphicsFailures.shift();
    }
    try {
      if (graphicsFailure) localStorage.setItem(`${this.key}:graphics-failures`, JSON.stringify(this.graphicsFailures));
      localStorage.setItem(this.key, JSON.stringify(this.samples));
    } catch {
      // Keep the in-memory record if the origin's storage is full.
    }
  }

  report({ testsOnly = false } = {}) {
    const samples = testsOnly ? this.testSamples() : this.samples.slice();
    const graphicsFailures = testsOnly
      ? this.graphicsFailures.filter(failure => samples.some(sample => sample.at === failure.at && sample.session === failure.session))
      : this.graphicsFailures.slice();
    return { schema: 1, userAgent: globalThis.navigator?.userAgent, samples, graphicsFailures };
  }

  testSamples() {
    const runs = new Map();
    for (const sample of this.samples) {
      if (!sample.rayTest || sample.build !== this.build || sample.modelRevision !== this.modelRevision) continue;
      if (runs.get(sample.rayTest)?.session !== sample.session) {
        runs.set(sample.rayTest, { session: sample.session, events: [] });
      }
      const run = runs.get(sample.rayTest);
      if (sample.event === 'sample') run.latestSample = sample;
      else if (sample.event !== 'dispose') run.events.push(sample);
    }
    return [...runs.values()].flatMap(({ events, latestSample }) =>
      latestSample ? [...events, latestSample] : events).sort((a, b) => a.at - b.at);
  }
}

import { WebGLRenderer } from 'three';

export class GraphicsContextError extends Error {
  constructor(message, options) {
    super(message, options);
    this.graphicsStartup = options?.graphicsStartup;
  }
}

function graphicsStartupFailure(context) {
  if (!context) return 'context-unavailable';
  if (context.isContextLost()) return 'context-lost';
  if (!context.getContextAttributes()) return 'missing-context-attributes';
  // Safari can return a context that cannot report shader precision.
  if (!context.getShaderPrecisionFormat(context.VERTEX_SHADER, context.HIGH_FLOAT)) return 'missing-vertex-precision';
  if (!context.getShaderPrecisionFormat(context.FRAGMENT_SHADER, context.HIGH_FLOAT)) return 'missing-fragment-precision';
}

function releaseContext(context) {
  if (context && !context.isContextLost()) context.getExtension('WEBGL_lose_context')?.loseContext();
}

export function createHouseRenderer(antialias = false) {
  // Safari can immediately lose contexts requested with "low-power", even
  // when the same session can create a working context at its default.
  const attributes = { alpha: false, antialias };
  try {
    return startHouseRenderer(attributes);
  } catch (error) {
    if (!(error instanceof GraphicsContextError) || error.graphicsStartup?.reason !== 'context-lost') throw error;
    // An iOS WebView can also return a lost default context while still able
    // to create a high-performance one. Context attributes require a new canvas.
    return startHouseRenderer({ ...attributes, powerPreference: 'high-performance' });
  }
}

function startHouseRenderer(attributes) {
  const canvas = document.createElement('canvas');
  let browserStatus, context;
  const onCreationError = event => { browserStatus = event.statusMessage || undefined; };
  canvas.addEventListener('webglcontextcreationerror', onCreationError);
  try {
    context = canvas.getContext('webgl2', attributes);
  } catch (cause) {
    throw new GraphicsContextError('The browser could not start WebGL 2.', {
      cause, graphicsStartup: { reason: 'get-context-threw', errorName: cause?.name, browserStatus },
    });
  } finally {
    canvas.removeEventListener('webglcontextcreationerror', onCreationError);
  }
  const startupFailure = graphicsStartupFailure(context);
  if (startupFailure) {
    releaseContext(context);
    throw new GraphicsContextError('The browser could not start WebGL 2.', {
      graphicsStartup: { reason: startupFailure, browserStatus },
    });
  }
  try {
    return new WebGLRenderer({ canvas, context, ...attributes });
  } catch (error) {
    const startupFailure = graphicsStartupFailure(context);
    releaseContext(context);
    if (startupFailure) {
      throw new GraphicsContextError('The graphics context was lost during startup.', {
        cause: error, graphicsStartup: { reason: startupFailure, errorName: error.name },
      });
    }
    throw error;
  }
}

export function disposeHouseRenderer(renderer) {
  const { domElement } = renderer;
  renderer.dispose();
  releaseContext(renderer.getContext());
  domElement.remove();
  domElement.width = domElement.height = 1;
}

export function watchGraphicsContext(canvas, context, onChange) {
  let lost = false;
  function markLost(reason) {
    if (lost) return;
    lost = true;
    onChange(true, reason);
  }
  const onLost = event => {
    event.preventDefault();
    markLost(event.statusMessage || undefined);
  };
  const onRestored = () => {
    lost = false;
    onChange(false);
  };
  canvas.addEventListener('webglcontextlost', onLost);
  canvas.addEventListener('webglcontextrestored', onRestored);
  return {
    get lost() { return lost; },
    checkLoss() {
      if (!lost && context.isContextLost()) markLost();
      return lost;
    },
    dispose() {
      canvas.removeEventListener('webglcontextlost', onLost);
      canvas.removeEventListener('webglcontextrestored', onRestored);
    },
  };
}

// Mobile WebKit can accept more draw commands than the GPU can retire.
export function limitGraphicsQueue(gl, drawInterval = 0, { tracePasses = false, sampleCooldownMs = 0 } = {}) {
  const slowFenceMs = 250;
  const stallMs = 4000;
  const pacedIntervalMs = 80;
  let fence, submittedAt, pausedAt, onComplete, queuedCooldown;
  let paced = false, nextDrawAt = 0;
  const stats = { fences: 0, released: 0, polls: 0, pendingPolls: 0,
    pacingDeferrals: 0, completions: 0, fenceMs: 0, longestFenceMs: 0, stalls: 0 };
  if (sampleCooldownMs > 0) Object.assign(stats, { sampleCooldownMs, sampleCooldowns: 0 });
  const checkpoints = [];
  let slowTrace, retried = false;
  let batch = 0;
  let lastCompletedBatch;
  let lastUnfencedBatch;
  let lastPassPollAt;

  function fenceStatus(status) {
    if (status === gl.ALREADY_SIGNALED || status === gl.CONDITION_SATISFIED) return 'signaled';
    if (status === gl.TIMEOUT_EXPIRED) return 'pending';
    if (status === gl.WAIT_FAILED) return 'wait-failed';
    return 'unknown';
  }

  function observePasses() {
    if (gl.isContextLost() || !checkpoints.some(entry => entry.sync && entry.status !== 'signaled')) return;
    // Fence status survives the loss only if we read it while the context works.
    lastPassPollAt = Date.now();
    for (const entry of checkpoints) {
      if (entry.sync && entry.status !== 'signaled' && !gl.isContextLost()) {
        entry.status = fenceStatus(gl.clientWaitSync(entry.sync, 0, 0));
      }
    }
  }

  function passStates() {
    return checkpoints.map(({ pass, status }) => ({ pass, status }));
  }

  function traceFence(status, elapsed) {
    observePasses();
    const contextLost = gl.isContextLost();
    const passes = passStates();
    return { waitedMs: Math.round(elapsed), contextLost, finalFence: fenceStatus(status), passes };
  }

  function captureFailure(reason) {
    if (!tracePasses) {
      stats.passFailure ??= {
        reason, contextLost: gl.isContextLost(), submitted: Boolean(fence),
        waitMs: fence ? Math.round(performance.now() - submittedAt) : undefined,
      };
      return;
    }
    if (!checkpoints.length && stats.passFailure) return;
    const passes = passStates();
    const unconfirmedPasses = passes.filter(entry => entry.status !== 'signaled' && entry.status !== 'returned');
    stats.passFailure = {
      reason, contextLost: gl.isContextLost(),
      batch: checkpoints.length ? batch + Number(!fence) : undefined,
      submitted: Boolean(fence),
      waitMs: fence ? Math.round(performance.now() - submittedAt) : undefined,
      lastPassPollAt,
      lastConfirmedPass: passes.findLast(entry => entry.status === 'signaled')?.pass
        ?? lastCompletedBatch?.passes.findLast(entry => entry.status === 'signaled')?.pass,
      firstUnconfirmedPass: unconfirmedPasses[0]?.pass,
      unconfirmedPasses,
      passes, lastCompletedBatch, lastUnfencedBatch,
    };
  }

  function releaseCheckpoints() {
    if (checkpoints.length && !gl.isContextLost()) {
      for (const { sync } of checkpoints) if (sync) gl.deleteSync(sync);
    }
    checkpoints.length = 0;
    lastPassPollAt = undefined;
  }

  function usePacedDraws() {
    if (gl.isContextLost()) throw new GraphicsContextError('The graphics context stopped.');
    // Some devices decline GPU synchronization while the context can still draw.
    paced = true;
    nextDrawAt = performance.now() + pacedIntervalMs;
  }

  return {
    get pending() { return Boolean(fence); },
    get stats() {
      return { ...stats, paced, pending: Boolean(fence),
        ...(tracePasses ? { passTracing: true, lastCompletedBatch, pendingPasses: passStates() } : {}) };
    },
    get paced() { return paced; },
    setPassTracing(enabled) {
      if (tracePasses === enabled) return;
      releaseCheckpoints();
      tracePasses = enabled;
    },
    get beginPass() {
      return tracePasses ? beginPass : undefined;
    },
    get checkpoint() {
      return tracePasses ? endPass : undefined;
    },
    captureFailure,
    ready() {
      const now = performance.now();
      if (now < nextDrawAt) {
        if (tracePasses && fence) observePasses();
        stats.pacingDeferrals++;
        return false;
      }
      if (!fence) return true;
      const elapsed = now - submittedAt;
      stats.polls++;
      const status = gl.clientWaitSync(fence, 0, 0);
      // After synchronization has worked, a failed wait is not evidence that
      // the draw finished. Fence the same commands once more, retaining the
      // original timeout, pass checkpoints and completion callback.
      if (status === gl.WAIT_FAILED && stats.completions && !retried && elapsed < stallMs && !gl.isContextLost()) {
        const replacement = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
        if (replacement) {
          gl.deleteSync(fence);
          stats.released++;
          fence = replacement;
          stats.fences++;
          stats.fenceRetries = (stats.fenceRetries ?? 0) + 1;
          retried = true;
          gl.flush();
          return false;
        }
      }
      if (status === gl.TIMEOUT_EXPIRED && elapsed < stallMs) {
        if (tracePasses) observePasses();
        if (tracePasses && elapsed >= slowFenceMs && !slowTrace) {
          slowTrace = traceFence(status, elapsed);
          stats.fenceTrace = { submission: stats.fences, firstSlowPoll: slowTrace };
        }
        stats.pendingPolls++;
        return false;
      }
      if (status === gl.TIMEOUT_EXPIRED || status === gl.WAIT_FAILED) {
        if (tracePasses) {
          stats.fenceTrace = { submission: stats.fences, firstSlowPoll: slowTrace, terminalPoll: traceFence(status, elapsed) };
        }
        captureFailure(status === gl.TIMEOUT_EXPIRED ? 'fence-timeout' : 'fence-wait-failed');
      } else if (tracePasses && fenceStatus(status) === 'signaled' && checkpoints.length) {
        for (const entry of checkpoints) if (entry.sync) entry.status = 'signaled';
        lastCompletedBatch = { batch, passes: passStates() };
      }
      releaseCheckpoints();
      gl.deleteSync(fence);
      stats.released++;
      fence = null;
      const completed = onComplete;
      const cooldown = queuedCooldown;
      onComplete = null;
      if (status === gl.TIMEOUT_EXPIRED) {
        stats.stalls++;
        stats.stallWaitMs = elapsed;
        throw new GraphicsContextError('The graphics queue stopped responding.');
      }
      if (status === gl.WAIT_FAILED) {
        if (stats.completions) throw new GraphicsContextError('The graphics queue could not confirm the last draw.');
        usePacedDraws();
        return false;
      }
      stats.completions++;
      stats.fenceMs += elapsed;
      stats.longestFenceMs = Math.max(stats.longestFenceMs, elapsed);
      completed?.(elapsed);
      if (completed && cooldown > 0) {
        // One in-flight batch caps the queue depth. An interval after
        // completion also leaves time without ray work on the GPU.
        nextDrawAt = now + cooldown;
        stats.sampleCooldowns++;
        return false;
      }
      return true;
    },
    submitted(onFinished, expedite = false) {
      slowTrace = undefined;
      retried = false;
      if (stats.fenceTrace) delete stats.fenceTrace;
      if (stats.passFailure && !gl.isContextLost()) delete stats.passFailure;
      if (!paced) fence = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      if (!fence) {
        if (stats.completions) {
          captureFailure(gl.isContextLost() ? 'context-lost' : 'fence-unavailable');
          releaseCheckpoints();
          throw new GraphicsContextError('The graphics queue could not track the last draw.');
        }
        if (gl.isContextLost()) captureFailure('context-lost');
        if (tracePasses && checkpoints.length) lastUnfencedBatch = { batch: batch + 1, passes: passStates() };
        batch++;
        releaseCheckpoints();
        usePacedDraws();
        return;
      }
      batch++;
      stats.fences++;
      onComplete = onFinished;
      submittedAt = performance.now();
      queuedCooldown = expedite ? 0 : sampleCooldownMs;
      nextDrawAt = submittedAt + (expedite ? 0 : drawInterval);
      gl.flush();
    },
    pause() { pausedAt ??= performance.now(); },
    resume() {
      if (pausedAt == null) return;
      if (fence) submittedAt += performance.now() - pausedAt;
      nextDrawAt = 0;
      pausedAt = null;
    },
    reset() {
      releaseCheckpoints();
      if (fence && !gl.isContextLost()) {
        gl.deleteSync(fence);
        stats.released++;
      }
      fence = null;
      onComplete = null;
      nextDrawAt = 0;
    },
  };

  function beginPass(pass) {
    if (gl.isContextLost()) return;
    checkpoints.push({ pass, status: 'started' });
  }

  function endPass(pass, external = false) {
    if (gl.isContextLost()) {
      captureFailure('context-lost');
      return;
    }
    if (checkpoints.at(-1)?.pass !== pass || checkpoints.at(-1).status !== 'started') beginPass(pass);
    const entry = checkpoints.at(-1);
    if (external) entry.status = 'returned';
    else {
      entry.sync = paced ? null : gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      entry.status = entry.sync ? 'unpolled' : 'unavailable';
    }
  }
}

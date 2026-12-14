import { VIEW_LABELS } from './view-mode.js';
import { DEFAULT_FIELD_OF_VIEW, validFieldOfView } from './camera-perspective.js';

function read(key) {
  try {
    return JSON.parse(localStorage.getItem(key));
  } catch {
    return null;
  }
}

export function readViewSelection(key) {
  const selection = read(key);
  if (typeof selection?.levelId !== 'string') return null;
  // Preserve the selected floor from the retired floor plan.
  if (selection.mode === 'plan') return { ...selection, mode: 'tracer' };
  return Object.hasOwn(VIEW_LABELS, selection.mode) ? selection : null;
}

function validVector(value) {
  return Array.isArray(value) && value.length === 3 && value.every(Number.isFinite);
}

function validPose(pose) {
  if (!validVector(pose?.position) || !validVector(pose.target)) return false;
  const distance = Math.hypot(...pose.position.map((coordinate, axis) => coordinate - pose.target[axis]));
  return distance > 0 && Number.isFinite(distance);
}

export function readViewPose(key, previousSelection) {
  const pose = read(`${key}:camera`);
  if (validPose(pose)) return pose;
  if (!previousSelection) return null;
  // Upgrade the pose on the last viewed floor from the per-floor format.
  const legacyModes = previousSelection.mode === 'lite' ? ['lite', 'tracer'] : ['tracer', 'lite'];
  for (const legacyMode of legacyModes) {
    const legacy = read(`${key}:${legacyMode}:${previousSelection.levelId}`);
    if (validPose(legacy)) return legacy;
  }
  return null;
}

export function saveViewState(key, mode, levelId, pose) {
  try {
    if (validPose(pose)) localStorage.setItem(`${key}:camera`, JSON.stringify(pose));
    localStorage.setItem(key, JSON.stringify({ mode, levelId }));
  } catch {
    // The viewer also works when the browser blocks storage.
  }
}

export function rendererFeatures(model, panel) {
  const keys = ['progressiveCamera', 'showCeilingUndersides', 'roomLocalUpdates', 'guidedSkylight', 'cachedSkylight'];
  return Object.fromEntries(keys.map(key => {
    const value = typeof panel?.[key] === 'boolean' ? panel[key] : model?.[key];
    return [key, value !== false];
  }));
}

export function readRenderExperiments(key) {
  const options = read(`${key}:render-experiments`);
  return {
    rasterPreview: options?.rasterPreview === true,
    gpuPassTrace: options?.gpuPassTrace === true,
  };
}

export function saveRenderExperiments(key, options) {
  try {
    localStorage.setItem(`${key}:render-experiments`, JSON.stringify(options));
  } catch {
    // The options still apply while the viewer is open.
  }
}

export function readFieldOfView(key) {
  const fov = read(`${key}:field-of-view`);
  return validFieldOfView(fov) ? fov : DEFAULT_FIELD_OF_VIEW;
}

export function saveFieldOfView(key, fov) {
  if (!validFieldOfView(fov)) return;
  try {
    localStorage.setItem(`${key}:field-of-view`, JSON.stringify(fov));
  } catch {
    // The choice still applies while the viewer is open.
  }
}

export function readResolutionMultiplier(key) {
  const multiplier = read(`${key}:resolution`);
  return [1, 2, 3].includes(multiplier) ? multiplier : 1;
}

export function saveResolutionMultiplier(key, multiplier) {
  try {
    localStorage.setItem(`${key}:resolution`, JSON.stringify(multiplier));
  } catch {
    // The choice still applies while the viewer is open.
  }
}

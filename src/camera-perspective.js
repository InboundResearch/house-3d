export const LEGACY_FIELD_OF_VIEW = 42;
export const DEFAULT_FIELD_OF_VIEW = 48;
export const MIN_FIELD_OF_VIEW = 25;
export const MAX_FIELD_OF_VIEW = 75;

export function validFieldOfView(value) {
  return Number.isFinite(value) && value >= MIN_FIELD_OF_VIEW && value <= MAX_FIELD_OF_VIEW;
}

// Keep the scale at the orbit target as the camera gets closer or farther.
export function framingScale(previous, next) {
  return Math.tan(previous * Math.PI / 360) / Math.tan(next * Math.PI / 360);
}

export function perspectivePose(camera, controls) {
  return { position: camera.position.toArray(), target: controls.target.toArray(), fov: camera.fov };
}

export function restorePerspectivePose(camera, controls, { position, target, fov }) {
  controls.target.fromArray(target);
  camera.position.fromArray(position);
  const previous = validFieldOfView(fov) ? fov : LEGACY_FIELD_OF_VIEW;
  if (previous !== camera.fov) camera.position.lerp(controls.target, 1 - framingScale(previous, camera.fov));
  controls.update();
}

export function setPerspectiveFieldOfView(camera, controls, fov) {
  if (!validFieldOfView(fov) || camera.fov === fov) return false;
  camera.position.lerp(controls.target, 1 - framingScale(camera.fov, fov));
  camera.fov = fov;
  camera.updateProjectionMatrix();
  controls.update();
  return true;
}

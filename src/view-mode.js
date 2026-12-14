export const VIEW_LABELS = Object.freeze({
  lite: 'Raster 3D',
  tracer: 'Ray-traced 3D',
});

export function mobileDevice(navigator, coarsePointer) {
  // iPadOS can send a desktop Mac user agent.
  return navigator.userAgentData?.mobile === true
    || /Android|iPhone|iPad|iPod/i.test(navigator.userAgent)
    || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1)
    || coarsePointer;
}

export function initialView(requestedView, savedView) {
  if (Object.hasOwn(VIEW_LABELS, requestedView)) return requestedView;
  return Object.hasOwn(VIEW_LABELS, savedView) ? savedView : 'tracer';
}

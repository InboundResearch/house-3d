export function watchViewActivity(element, onChange) {
  let inViewport = typeof IntersectionObserver === 'undefined';
  let pageShown = true, active;
  const waiters = new Set();
  function update() {
    const next = inViewport && pageShown && !document.hidden;
    if (next === active) return;
    active = next;
    onChange(active);
    if (active) for (const finish of waiters) finish();
  }
  const observer = inViewport ? null : new IntersectionObserver(([entry]) => {
    inViewport = entry.isIntersecting && entry.intersectionRect.width > 0 && entry.intersectionRect.height > 0;
    update();
  });
  observer?.observe(element);
  const hide = () => { pageShown = false; update(); };
  const show = () => { pageShown = true; update(); };
  window.addEventListener('pagehide', hide);
  window.addEventListener('pageshow', show);
  document.addEventListener('visibilitychange', update);
  update();
  return {
    async whenActive(signal) {
      if (active || signal.aborted) return;
      await new Promise(resolve => {
        function finish() {
          waiters.delete(finish);
          signal.removeEventListener('abort', finish);
          resolve();
        }
        waiters.add(finish);
        signal.addEventListener('abort', finish, { once: true });
      });
    },
    dispose() {
      observer?.disconnect();
      window.removeEventListener('pagehide', hide);
      window.removeEventListener('pageshow', show);
      document.removeEventListener('visibilitychange', update);
      for (const finish of waiters) finish();
    },
  };
}

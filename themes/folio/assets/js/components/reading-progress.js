/* ghostcn reading progress: scroll-linked article progress bar, CSP-safe via native <progress>. */
(() => {
  function init() {
    const widgets = [...document.querySelectorAll('[data-ghcn-reading-progress]')].filter(el => !el.dataset.ghcnProgressReady);
    if (!widgets.length) return;
    const entries = widgets.map(el => {
      el.dataset.ghcnProgressReady = 'true';
      let target = null;
      try { target = document.querySelector(el.dataset.contentSelector || '.ghcn-article-content'); } catch {}
      const bar = el.querySelector('progress');
      return bar ? { el, bar, target } : null;
    }).filter(Boolean);
    if (!entries.length) return;

    let frame = 0;
    const update = () => {
      frame = 0;
      const vh = window.innerHeight || 1;
      for (const { bar, target } of entries) {
        let ratio = 0;
        if (target) {
          const rect = target.getBoundingClientRect();
          if (rect.height <= vh) continue;
          ratio = Math.min(1, Math.max(0, -rect.top / Math.max(1, rect.height - vh)));
        } else {
          const doc = document.scrollingElement || document.documentElement;
          if (doc.scrollHeight <= doc.clientHeight + 4) continue;
          ratio = Math.min(1, Math.max(0, doc.scrollTop / Math.max(1, doc.scrollHeight - doc.clientHeight)));
        }
        const percent = Math.round(ratio * 100);
        bar.value = percent;
        bar.setAttribute('aria-valuenow', String(percent));
      }
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update); };
    update();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init, { once: true });
  else init();
})();
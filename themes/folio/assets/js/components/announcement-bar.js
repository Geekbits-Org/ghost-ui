/* ghostcn announcement bar: dismisses with sessionStorage persistence, repeat-safe. */
(() => {
  function init() {
    document.querySelectorAll('[data-ghcn-announcement]').forEach(bar => {
      if (bar.dataset.ghcnAnnouncementReady) return;
      bar.dataset.ghcnAnnouncementReady = 'true';
      const key = 'ghcn-announcement:' + (bar.dataset.storageKey || 'default');
      try {
        if (sessionStorage.getItem(key) === 'dismissed') { bar.hidden = true; return; }
      } catch {}
      const btn = bar.querySelector('[data-announcement-dismiss]');
      if (!btn) return;
      btn.addEventListener('click', () => {
        bar.hidden = true;
        try { sessionStorage.setItem(key, 'dismissed'); } catch {}
      });
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init, { once: true });
  else init();
})();
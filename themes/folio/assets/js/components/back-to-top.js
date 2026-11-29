/* ghostcn back-to-top: reveals after scroll threshold and scrolls smoothly respecting reduced motion. */
(() => {
  function init() {
    const buttons = [...document.querySelectorAll('[data-ghcn-back-to-top]')].filter(btn => !btn.dataset.ghcnTopReady);
    if (!buttons.length) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    buttons.forEach(btn => {
      btn.dataset.ghcnTopReady = 'true';
      btn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: reduced.matches ? 'instant' : 'smooth' });
      });
    });
    const update = () => {
      const y = window.scrollY || document.documentElement.scrollTop || 0;
      buttons.forEach(btn => {
        if (btn.dataset.alwaysVisible === 'true') { btn.hidden = false; return; }
        const threshold = Number(btn.dataset.threshold) || 320;
        btn.hidden = y < threshold;
      });
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init, { once: true });
  else init();
})();
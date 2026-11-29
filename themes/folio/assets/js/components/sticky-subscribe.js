/* ghostcn sticky-subscribe: scroll-triggered dismissible subscribe prompt, CSP-safe, repeat-safe. */
(() => {
  const KEY = 'ghcn-sticky-sub-dismissed';

  function isDismissed(id) {
    try { return sessionStorage.getItem(KEY + ':' + id) === '1'; } catch { return false; }
  }

  function dismiss(el, id) {
    el.hidden = true;
    el.dataset.visible = 'false';
    try { sessionStorage.setItem(KEY + ':' + id, '1'); } catch {}
  }

  function init() {
    document.querySelectorAll('[data-ghcn-sticky-sub]').forEach(el => {
      if (el.dataset.ghcnStickySubReady) return;
      el.dataset.ghcnStickySubReady = 'true';
      const id = el.dataset.dismissKey || 'default';
      const always = el.dataset.alwaysVisible === 'true';
      if (!always && isDismissed(id)) {
        el.hidden = true;
        return;
      }
      const closeBtn = el.querySelector('[data-sticky-sub-close]');
      if (closeBtn) closeBtn.addEventListener('click', () => dismiss(el, id));
      if (always) {
        el.hidden = false;
        el.dataset.visible = 'true';
        return;
      }
      const pct = Math.min(95, Math.max(5, Number(el.dataset.threshold) || 35));
      let footerInView = false;
      const update = () => {
        if (el.hidden) return;
        const doc = document.documentElement;
        const max = doc.scrollHeight - window.innerHeight;
        const ratio = max > 40 ? (window.scrollY / max) * 100 : 0;
        el.dataset.visible = (!footerInView && ratio >= pct) ? 'true' : 'false';
      };
      const footers = document.querySelectorAll('body > footer, .folio-footer, .ghcn-footer');
      const footer = footers[footers.length - 1] || document.querySelector('footer');
      if (footer && typeof IntersectionObserver !== 'undefined') {
        const io = new IntersectionObserver(entries => {
          footerInView = entries.some(entry => entry.isIntersecting);
          update();
        }, { threshold: 0.05 });
        io.observe(footer);
      }
      update();
      window.addEventListener('scroll', update, { passive: true });
      window.addEventListener('resize', update, { passive: true });
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init, { once: true });
  else init();
})();
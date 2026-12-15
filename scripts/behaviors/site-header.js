(() => {
  function init() {
    document.querySelectorAll('.ghcn-header__mobile').forEach(menu => {
      if (menu.dataset.ready) return;
      menu.dataset.ready = 'true';
      const trigger = menu.querySelector('summary');
      const inner = menu.closest('.ghcn-header__inner');
      document.addEventListener('keydown', event => {
        if (event.key !== 'Escape' || !menu.open || event.defaultPrevented) return;
        menu.open = false;
        trigger.focus();
      });
      document.addEventListener('click', event => {
        if (!menu.contains(event.target) || event.target.closest('a')) menu.open = false;
      });
      const measure = () => {
        inner.removeAttribute('data-collapse');
        const nav = inner.querySelector('.ghcn-header__nav');
        const links = nav.querySelectorAll('.nav > li');
        if (!nav.getClientRects().length) return;
        const wraps = links.length && links[0].offsetTop !== links[links.length - 1].offsetTop;
        if (wraps || inner.scrollWidth > inner.clientWidth + 1) inner.dataset.collapse = 'true';
        else menu.open = false;
      };
      if (typeof ResizeObserver !== 'undefined') {
        let width;
        new ResizeObserver(([entry]) => {
          if (entry.contentRect.width !== width) { width = entry.contentRect.width; measure(); }
        }).observe(inner);
      }
      measure();
      document.fonts?.ready.then(measure);
      document.fonts?.addEventListener('loadingdone', measure);
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init, { once: true });
  else init();
})();

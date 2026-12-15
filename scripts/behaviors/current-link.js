(() => {
  function init() {
    const path = value => value.replace(/\/+$/, '') || '/';
    document.querySelectorAll('.ghcn-tag-bar,.ghcn-mobile-dock').forEach(nav => {
      if (nav.dataset.ghcnRouteReady) return;
      nav.dataset.ghcnRouteReady = 'true';
      if (nav.classList.contains('ghcn-mobile-dock')) {
        nav.querySelector('a[href="#top"]')?.addEventListener('click', event => {
          event.preventDefault();
          window.scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
          const main = document.querySelector('main');
          if (main) { if (!main.hasAttribute('tabindex')) main.tabIndex = -1; main.focus({ preventScroll:true }); }
        });
      }
      const current = [...nav.querySelectorAll('a[href]')].find(link =>
        link.origin === location.origin && !link.hash && path(link.pathname) === path(location.pathname));
      if (!current) return;
      current.setAttribute('aria-current','page');
      const strip = current.closest('.ghcn-tag-bar__list');
      if (strip && strip.scrollWidth > strip.clientWidth) {
        const target = current.getBoundingClientRect();
        strip.scrollBy({ left: target.left - strip.getBoundingClientRect().left + (target.width - strip.clientWidth) / 2, behavior: 'instant' });
      }
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init, { once: true });
  else init();
})();

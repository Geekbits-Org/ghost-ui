(() => {
  function init() {
    document.querySelectorAll('[data-ghcn-carousel]').forEach(root => {
      const track = root.querySelector('[data-carousel-track]');
      if (!track?.children.length || root.dataset.ghcnCarouselReady) return;
      root.dataset.ghcnCarouselReady = 'true';
      const prev = root.querySelector('[data-carousel-prev]');
      const next = root.querySelector('[data-carousel-next]');
      const count = document.createElement('span');
      count.className = 'ghcn-carousel__count';
      count.setAttribute('role', 'status');
      prev.before(count);
      const cards = [...track.children];
      const reduced = matchMedia('(prefers-reduced-motion: reduce)');
      const rtl = () => getComputedStyle(track).direction === 'rtl';
      const offset = card => {
        const box = track.getBoundingClientRect();
        const rect = card.getBoundingClientRect();
        return rtl() ? box.right - rect.right : rect.left - box.left;
      };
      function update() {
        const position = Math.abs(track.scrollLeft);
        const extent = track.scrollWidth - track.clientWidth;
        prev.parentElement.hidden = extent < 2;
        prev.disabled = position < 2;
        next.disabled = position >= extent - 2;
        const visible = cards.filter(card => offset(card) >= -2 && offset(card) < track.clientWidth - 2);
        if (visible.length) {
          const start = cards.indexOf(visible[0]) + 1;
          const end = cards.indexOf(visible[visible.length - 1]) + 1;
          const label = (start === end ? start : start + '–' + end) + ' / ' + cards.length;
          if (count.textContent !== label) count.textContent = label;
        }
      }
      function move(direction) {
        const offsets = cards.map(offset);
        const delta = direction > 0 ? offsets.find(x => x > 2) : offsets.reverse().find(x => x < -2);
        if (delta != null) track.scrollBy({left: rtl() ? -delta : delta, behavior: reduced.matches ? 'instant' : 'smooth'});
      }
      prev.addEventListener('click', () => move(-1));
      next.addEventListener('click', () => move(1));
      track.addEventListener('scroll', update, { passive: true });
      if (typeof ResizeObserver !== 'undefined') new ResizeObserver(update).observe(track);
      else window.addEventListener('resize', update);
      update();
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init, { once: true });
  else init();
})();

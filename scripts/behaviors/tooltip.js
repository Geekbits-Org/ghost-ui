(() => {
  function init() {
    document.querySelectorAll('.ghcn-ui-tooltip').forEach((root, index) => {
      const button = root.querySelector('button');
      const bubble = root.querySelector('[role="tooltip"]');
      if (!button || !bubble || bubble.id) return;
      bubble.id = 'ghcn-tip-' + index;
      button.setAttribute('aria-describedby', bubble.id);
      const preferred = root.dataset.placement;
      function position() {
        const box = button.getBoundingClientRect();
        const width = bubble.offsetWidth, height = bubble.offsetHeight;
        let side = preferred;
        if (side === 'left' && box.left < width + 16 || side === 'right' && innerWidth - box.right < width + 16) side = 'top';
        if (side === 'top' && box.top < height + 16) side = 'bottom';
        else if (side === 'bottom' && innerHeight - box.bottom < height + 16) side = 'top';
        root.dataset.placement = side;
        delete root.dataset.shift;
        if (side === 'top' || side === 'bottom') {
          const center = box.left + box.width / 2;
          if (center < width / 2 + 8) root.dataset.shift = 'start';
          else if (innerWidth - center < width / 2 + 8) root.dataset.shift = 'end';
        }
      }
      function open() { delete root.dataset.dismissed; position(); }
      function close() { root.dataset.dismissed = 'true'; delete root.dataset.pinned; }
      button.addEventListener('focus', open);
      root.addEventListener('pointerenter', open);
      button.addEventListener('click', () => {
        if (root.dataset.pinned) close();
        else { open(); root.dataset.pinned = 'true'; }
      });
      button.addEventListener('blur', close);
      document.addEventListener('keydown', e => {
        if (e.key === 'Escape' && root.matches(':hover,:focus-within,[data-pinned]')) close();
      });
      document.addEventListener('pointerdown', e => { if (!root.contains(e.target)) close(); });
      window.addEventListener('resize', position);
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init, { once: true });
  else init();
})();

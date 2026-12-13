(() => {
  function init() {
    for (const list of document.querySelectorAll('.ghcn-breadcrumbs__list')) {
      const parts = [...list.children];
      if (parts.length < 4 || !window.ResizeObserver) continue;
      const ancestors = parts.slice(0,-2);
      const item = document.createElement('li');
      const more = document.createElement('button');
      more.textContent = '…';
      more.type = 'button';
      const nav = list.closest('.ghcn-breadcrumbs');
      more.setAttribute('aria-label', nav?.dataset.labelExpand || 'Full path');
      item.append(more);
      list.prepend(item);
      let expanded = false;
      function update() {
        const narrow = list.parentElement.clientWidth < 500;
        item.hidden = !narrow;
        more.setAttribute('aria-expanded', String(expanded));
        ancestors.forEach(part => part.hidden = narrow && !expanded);
      }
      more.addEventListener('click', () => { expanded = !expanded; update(); });
      list.addEventListener('keydown', event => {
        if (event.key === 'Escape' && expanded && !item.hidden) {
          expanded = false;
          update();
          more.focus();
        }
      });
      new ResizeObserver(update).observe(list.parentElement);
      update();
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init, { once: true });
  else init();
})();

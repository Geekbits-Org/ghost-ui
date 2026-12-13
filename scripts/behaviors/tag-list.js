(() => {
  function init() {
    document.querySelectorAll('.ghcn-tag-list[data-limit]').forEach(nav => {
      const limit = Number(nav.dataset.limit);
      const list = nav.querySelector('ul');
      if (!Number.isInteger(limit) || limit < 1 || list.children.length <= limit) return;
      const more = document.createElement('button');
      more.type = 'button';
      const fewerText = nav.dataset.labelFewer || 'Fewer topics';
      const moreTpl = nav.dataset.labelMore || '+{count} more topics';
      const update = expanded => {
        Array.from(list.children).slice(limit).forEach(item => item.hidden = !expanded);
        more.textContent = expanded ? fewerText : moreTpl.replace('{count}', String(list.children.length - limit));
        more.setAttribute('aria-expanded',String(expanded));
      };
      more.addEventListener('click', () => update(more.getAttribute('aria-expanded') !== 'true'));
      nav.prepend(more);
      update(false);
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init, { once: true });
  else init();
})();

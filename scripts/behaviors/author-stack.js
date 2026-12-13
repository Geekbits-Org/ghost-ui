(() => {
  function init() {
    document.querySelectorAll('.ghcn-author-stack').forEach(stack => {
      const avatars = stack.querySelectorAll('.ghcn-author-stack__avatar');
      const names = stack.querySelector('.ghcn-author-stack__names');
      if (avatars.length <= 3 || !names) return;
      const more = document.createElement('button');
      more.type = 'button';
      const fewerText = stack.dataset.labelFewer || 'Show fewer';
      const moreTpl = stack.dataset.labelMore || '+{count} more authors';
      const update = expanded => {
        Array.from(names.children).slice(5).forEach(item => item.hidden = !expanded);
        more.textContent = expanded ? fewerText : moreTpl.replace('{count}', String(avatars.length - 3));
        more.setAttribute('aria-expanded',String(expanded));
      };
      more.addEventListener('click', () => update(more.getAttribute('aria-expanded') !== 'true'));
      names.before(more);
      update(false);
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init, { once: true });
  else init();
})();

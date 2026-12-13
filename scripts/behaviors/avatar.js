(() => {
  function init() {
    document.querySelectorAll('.ghcn-ui-avatar img').forEach(img => {
      const fallback = () => {
        const span = document.createElement('span');
        span.className = 'ghcn-ui-avatar__fallback';
        if (img.alt) {
          span.setAttribute('role','img');
          span.setAttribute('aria-label',img.alt);
        } else span.setAttribute('aria-hidden','true');
        span.textContent = img.dataset.initials || [...img.alt][0] || '?';
        img.replaceWith(span);
      };
      if (img.complete && !img.naturalWidth) fallback();
      else img.addEventListener('error', fallback, { once:true });
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init, { once: true });
  else init();
})();

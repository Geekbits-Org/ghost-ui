(() => {
  function init() {
    document.querySelectorAll('.ghcn-account-card [data-members-signout]').forEach(button => {
      button.addEventListener('click', event => {
        if (event.defaultPrevented) return;
        if (button.hasAttribute('aria-busy')) {
          event.preventDefault();
          event.stopImmediatePropagation();
          return;
        }
        const card = button.closest('.ghcn-account-card');
        const label = button.textContent;
        button.setAttribute('aria-busy','true');
        button.textContent = button.dataset.labelSigningOut || card?.dataset.labelSigningOut || 'Signing out…';
        setTimeout(() => {
          button.removeAttribute('aria-busy');
          button.textContent = label;
        }, 8000);
      },true);
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init, { once: true });
  else init();
})();

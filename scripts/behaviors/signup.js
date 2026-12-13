(() => {
  function init() {
    document.querySelectorAll('form[data-members-form="subscribe"] [data-ghcn-change-email]').forEach(change => {
      const form = change.form;
      if (!form || form.dataset.ghcnSignup) return;
      form.dataset.ghcnSignup = 'true';
      const email = form.querySelector('[data-members-email]');
      const submit = form.querySelector('[type="submit"]');
      const address = form.querySelector('[data-ghcn-address]');
      const pending = () => form.classList.contains('loading');
      const confirmed = () => form.classList.contains('success');
      form.addEventListener('submit', event => {
        if (pending() || confirmed()) {
          event.preventDefault();
          event.stopImmediatePropagation();
        }
      }, true);
      function update() {
        const locked = pending() || confirmed();
        submit.setAttribute('aria-busy', String(pending()));
        submit.setAttribute('aria-disabled', String(locked));
        email.readOnly = locked;
        if (address) address.textContent = confirmed() ? email.value : '';
        if (confirmed() && (submit === document.activeElement || email === document.activeElement)) {
          change.focus({preventScroll:true});
        }
      }
      new MutationObserver(update).observe(form, {attributes:true, attributeFilter:['class']});
      change.addEventListener('click', () => {
        form.classList.remove('success','error');
        update();
        email.focus();
        email.select();
      });
      update();
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init, { once: true });
  else init();
})();

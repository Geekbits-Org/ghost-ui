(() => {
  function init() {
    document.querySelectorAll('button.ghcn-ui-button[data-pending]').forEach(button => {
      const form = button.form;
      if (!form || button.type !== 'submit') return;
      const reset = () => {
        button.removeAttribute('aria-busy');
        button.removeAttribute('aria-disabled');
      };
      form.addEventListener('submit',event => {
        if (event.submitter !== button && event.submitter) return;
        if (button.getAttribute('aria-busy') === 'true') {
          event.preventDefault();
          event.stopImmediatePropagation();
          return;
        }
        button.setAttribute('aria-busy','true');
        button.setAttribute('aria-disabled','true');
        // Custom handlers can keep the pending label until their request settles.
        const requests = [];
        button.dispatchEvent(new CustomEvent('ghcn:pending',{ bubbles:true, detail:{
          waitUntil:request => requests.push(Promise.resolve(request))
        }}));
        if (requests.length) Promise.allSettled(requests).then(reset);
        else setTimeout(() => { if (event.defaultPrevented) reset(); },0);
      },true);
      button.addEventListener('ghcn:reset', reset);
      form.addEventListener('reset',reset);
      window.addEventListener('pageshow', reset);
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init, { once: true });
  else init();
})();

(() => {
  function init() {
    document.querySelectorAll('.ghcn-contact__field [required]').forEach((field,index) => {
      if (!field.form || field.dataset.ghcnValidationReady) return;
      field.dataset.ghcnValidationReady = 'true';
      const error = document.createElement('small');
      error.id = 'ghcn-contact-error-' + index;
      field.after(error);
      field.setAttribute('aria-describedby', [field.getAttribute('aria-describedby'),error.id].filter(Boolean).join(' '));
      function check() {
        error.textContent = field.validationMessage;
        field.setAttribute('aria-invalid',String(!field.validity.valid));
      }
      field.addEventListener('blur',check);
      field.addEventListener('invalid',check);
      field.addEventListener('input',()=>{ if (error.textContent) check(); });
      field.form.addEventListener('reset',()=>{
        error.textContent = '';
        field.removeAttribute('aria-invalid');
      });
    });
    document.querySelectorAll('.ghcn-contact__form[data-async]').forEach(form => {
      const status = form.querySelector('[role="status"]');
      const button = form.querySelector('button[type="submit"]');
      if (!status || !button || form.dataset.ghcnContactReady) return;
      form.dataset.ghcnContactReady = 'true';
      const label = button.textContent;
      const root = form.closest('.ghcn-contact');
      const sendingText = form.dataset.labelSending || root?.dataset.labelSending || 'Sending…';
      const successText = form.dataset.labelSuccess || root?.dataset.labelSuccess || 'Thank you. Your message was submitted.';
      const errorText = form.dataset.labelError || root?.dataset.labelError || 'Could not confirm delivery. Your draft is still here. Please try again.';
      form.addEventListener('submit', async event => {
        if (event.defaultPrevented) return;
        event.preventDefault();
        if (form.hasAttribute('aria-busy')) return;
        const controller = new AbortController();
        const timer = setTimeout(() => controller.abort(),15000);
        form.setAttribute('aria-busy','true');
        button.setAttribute('aria-disabled','true');
        button.textContent = sendingText;
        status.textContent = '';
        const data = new FormData(form);
        const fields = [...form.querySelectorAll('input:enabled,textarea:enabled,select:enabled')];
        fields.forEach(field => field.disabled = true);
        try {
          const response = await fetch(form.action, { method:'POST', headers:{Accept:'application/json'}, body:data, signal:controller.signal });
          if (!response.ok) throw Error();
          if (response.headers.get('content-type')?.includes('application/json')) {
            const result = await response.json();
            if (result?.ok === false || result?.success === false || result?.errors?.length) throw Error();
          }
          form.reset();
          status.textContent = successText;
        } catch {
          status.textContent = errorText;
        } finally {
          clearTimeout(timer);
          fields.forEach(field => field.disabled = false);
          button.textContent = label;
          form.removeAttribute('aria-busy');
          button.removeAttribute('aria-disabled');
        }
      });
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init, { once: true });
  else init();
})();

(() => {
  function init() {
    document.querySelectorAll('.ghcn-ui-field input,.ghcn-ui-textarea textarea,.ghcn-ui-select select').forEach((field,index) => {
      if (field.dataset.ghcnField) return;
      field.dataset.ghcnField = 'true';
      const wrapper = field.closest('.ghcn-ui-field,.ghcn-ui-textarea,.ghcn-ui-select');
      const hint = wrapper.querySelector('[class*="__hint"]');
      const error = document.createElement('span');
      const id = 'ghcn-field-' + index;
      if (hint && !hint.id) hint.id = id + '-hint';
      error.id = id + '-error';
      error.className = 'ghcn-field-error';
      error.setAttribute('role','status');
      wrapper.append(error);
      let touched = field.getAttribute('aria-invalid') === 'true';
      function validate() {
        const invalid = touched && !field.validity.valid;
        field.setAttribute('aria-invalid', String(invalid));
        error.textContent = invalid ? (field.dataset.error || field.validationMessage) : '';
        field.setAttribute('aria-describedby', [hint?.id, invalid && error.id].filter(Boolean).join(' '));
      }
      function check() { touched = true; validate(); }
      field.addEventListener('blur',check);
      field.addEventListener('invalid',check);
      field.addEventListener('input',() => { if (touched) validate(); });
      if (hint) field.setAttribute('aria-describedby', hint.id);
      if (touched && field.dataset.error) {
        error.textContent = field.dataset.error;
        field.setAttribute('aria-describedby', [hint?.id,error.id].filter(Boolean).join(' '));
      }
      if (field.tagName === 'TEXTAREA' && field.maxLength > 0) {
        const counter = document.createElement('small');
        wrapper.append(counter);
        const leftTpl = wrapper.dataset.labelCharsLeft || '{count} characters left';
        const count = () => {
          const left = field.maxLength - field.value.length;
          counter.textContent = left <= Math.max(20,field.maxLength / 5) ? leftTpl.replace('{count}', String(left)) : '';
        };
        field.addEventListener('input', count);
        count();
      }
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init, { once: true });
  else init();
})();

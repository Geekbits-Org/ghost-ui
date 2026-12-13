(() => {
  function init() {
    const region = document.querySelector('[data-ghcn-toast-region]');
    if (!region || window.ghcnToast) return;
    function wire(item, auto) {
      let timer;
      const stop = () => clearTimeout(timer);
      const dismiss = () => {
        stop();
        item.remove();
      };
      function resume() {
        stop();
        if (auto && item.dataset.variant !== 'error' && !item.matches(':hover,:focus-within')) timer = setTimeout(dismiss, 5000);
      }
      item.querySelector('button')?.addEventListener('click', dismiss);
      item.addEventListener('mouseenter', stop);
      item.addEventListener('mouseleave', resume);
      item.addEventListener('focusin', stop);
      item.addEventListener('focusout', () => requestAnimationFrame(resume));
      item.addEventListener('ghcn:repeat', resume);
      resume();
    }
    document.querySelectorAll('[data-ghcn-toast-region] .ghcn-toast').forEach(item => wire(item, false));
    function show(root, message, variant) {
      if (!message?.trim()) return;
      const type = ['success','warning','error'].includes(variant) ? variant : 'default';
      const same = [...root.children].find(item => item.dataset.variant === type && item.querySelector('.ghcn-toast__text')?.textContent === message);
      if (same) { same.dispatchEvent(new Event('ghcn:repeat')); return; }
      const item = document.createElement('div');
      item.className = 'ghcn-toast';
      item.dataset.variant = type;
      const dot = document.createElement('span');
      dot.className = 'ghcn-toast__dot';
      dot.setAttribute('aria-hidden', 'true');
      const text = document.createElement('span');
      text.className = 'ghcn-toast__text';
      text.textContent = message;
      const close = document.createElement('button');
      close.type = 'button';
      close.className = 'ghcn-toast__close';
      close.setAttribute('aria-label', root.dataset.labelDismiss || 'Dismiss notification');
      close.textContent = '×';
      item.append(dot,text,close);
      root.append(item);
      wire(item,true);
    }
    window.ghcnToast = (message, variant) => show(region, String(message || ''), variant);
    document.addEventListener('click', event => {
      const btn = event.target.closest('[data-ghcn-toast-trigger]');
      if (btn) show(btn.closest('[data-ghcn-toast-region]') || region, btn.dataset.toastMessage, btn.dataset.toastVariant);
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init, { once: true });
  else init();
})();

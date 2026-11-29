/* ghostcn code-copy: injects language label and accessible copy button onto <pre><code> blocks. */
(() => {
  function init() {
    document.querySelectorAll('[data-ghcn-code-copy]').forEach(marker => {
      if (marker.dataset.ghcnCodeCopyReady) return;
      marker.dataset.ghcnCodeCopyReady = 'true';
      const variant = marker.dataset.variant || 'default';
      let scope = document;
      try {
        const sel = marker.dataset.contentSelector || '.ghcn-article-content';
        const target = marker.parentElement?.querySelector(sel) || document.querySelector(sel);
        if (target) scope = target;
      } catch {}
      scope.querySelectorAll('pre').forEach(pre => {
        if (pre.closest('.ghcn-code-block')) return;
        const code = pre.querySelector('code');
        if (!code) return;
        const wrapper = document.createElement('div');
        wrapper.className = 'ghcn-code-block';
        wrapper.dataset.variant = variant;
        const bar = document.createElement('div');
        bar.className = 'ghcn-code-block__bar';
        const langMatch = (code.className || '').match(/language-([a-z0-9+#-]+)/i);
        const lang = document.createElement('span');
        lang.className = 'ghcn-code-block__lang';
        lang.textContent = langMatch ? langMatch[1].toUpperCase() : 'CODE';
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'ghcn-code-block__copy';
        btn.textContent = 'Copy';
        btn.setAttribute('aria-label', 'Copy code');
        btn.addEventListener('click', async () => {
          try {
            await navigator.clipboard.writeText(code.textContent || '');
            btn.textContent = 'Copied';
            btn.dataset.copied = 'true';
            setTimeout(() => { btn.textContent = 'Copy'; delete btn.dataset.copied; }, 1800);
          } catch {
            btn.textContent = 'Failed';
            setTimeout(() => { btn.textContent = 'Copy'; }, 1800);
          }
        });
        bar.append(lang, btn);
        pre.parentNode.insertBefore(wrapper, pre);
        wrapper.append(bar, pre);
      });
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init, { once: true });
  else init();
})();
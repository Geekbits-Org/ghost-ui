/* ghostcn share buttons: copy-link feedback and native Web Share progressive enhancement. */
(() => {
  function init() {
    document.querySelectorAll('[data-ghcn-share]').forEach(root => {
      if (root.dataset.ghcnShareReady) return;
      root.dataset.ghcnShareReady = 'true';
      const status = root.querySelector('[data-share-status]');
      const copyBtn = root.querySelector('[data-share-copy]');
      const nativeBtn = root.querySelector('[data-share-native]');
      const shareUrl = root.dataset.shareUrl || window.location.href;
      const shareTitle = root.dataset.shareTitle || document.title;

      if (copyBtn) {
        copyBtn.addEventListener('click', async () => {
          const label = copyBtn.querySelector('[data-copy-label]');
          try {
            if (navigator.clipboard?.writeText) {
              await navigator.clipboard.writeText(shareUrl);
            } else {
              const input = document.createElement('input');
              input.value = shareUrl;
              document.body.append(input);
              input.select();
              document.execCommand('copy');
              input.remove();
            }
            if (label) label.textContent = 'Copied';
            if (status) status.textContent = 'Link copied to clipboard.';
            setTimeout(() => {
              if (label) label.textContent = 'Copy link';
              if (status) status.textContent = '';
            }, 2000);
          } catch {
            if (status) status.textContent = 'Could not copy link automatically.';
          }
        });
      }

      if (nativeBtn && typeof navigator.share === 'function') {
        nativeBtn.hidden = false;
        nativeBtn.addEventListener('click', () => {
          navigator.share({ title: shareTitle, url: shareUrl }).catch(() => {});
        });
      }
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init, { once: true });
  else init();
})();
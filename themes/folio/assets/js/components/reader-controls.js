/* ghostcn reader-controls: persists article font size and serif/sans toggle via data attributes (CSP-safe). */
(() => {
  const SIZE_KEY = 'ghcn-reader-size';
  const FONT_KEY = 'ghcn-reader-font';
  const SIZES = ['sm', 'md', 'lg'];

  function readStore(key, allowed, fallback) {
    try {
      const value = localStorage.getItem(key);
      if (allowed.includes(value)) return value;
    } catch {}
    return fallback;
  }

  function apply(root, size, font, persist) {
    const selector = root.dataset.contentSelector || '.ghcn-article-content';
    const target = root.parentElement?.querySelector(selector) || document.querySelector(selector);
    if (target) {
      target.dataset.ghcnFontSize = size;
      target.dataset.ghcnFontFamily = font;
    }
    if (persist) {
      try { localStorage.setItem(SIZE_KEY, size); localStorage.setItem(FONT_KEY, font); } catch {}
    }
    root.dataset.sizeValue = size;
    root.dataset.fontValue = font;
    root.querySelectorAll('[data-reader-size]').forEach(btn => {
      btn.setAttribute('aria-pressed', String(btn.dataset.readerSize === size));
    });
    root.querySelectorAll('[data-reader-font]').forEach(btn => {
      btn.setAttribute('aria-pressed', String(btn.dataset.readerFont === font));
    });
  }

  function init() {
    const initialSize = readStore(SIZE_KEY, SIZES, 'md');
    const initialFont = readStore(FONT_KEY, ['sans', 'serif'], 'sans');
    document.querySelectorAll('[data-ghcn-reader-controls]').forEach(root => {
      if (root.dataset.ghcnReaderReady) return;
      root.dataset.ghcnReaderReady = 'true';
      apply(root, initialSize, initialFont, false);
      root.querySelectorAll('[data-reader-size]').forEach(btn => {
        btn.addEventListener('click', () => {
          const next = btn.dataset.readerSize;
          if (SIZES.includes(next)) apply(root, next, root.dataset.fontValue || 'sans', true);
        });
      });
      root.querySelectorAll('[data-reader-font]').forEach(btn => {
        btn.addEventListener('click', () => {
          const next = btn.dataset.readerFont;
          if (next === 'sans' || next === 'serif') apply(root, root.dataset.sizeValue || 'md', next, true);
        });
      });
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init, { once: true });
  else init();
})();
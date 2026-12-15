/* Reader overrides are optional. Missing keys inherit the publication typography. */
(() => {
  const sizes = ['sm', 'lg'], faces = ['sans', 'serif', 'mono'];
  const sizeKey = 'ghcn-reader-size', fontKey = 'ghcn-reader-font';
  function read(key, allowed) {
    try { const value = localStorage.getItem(key); return allowed.includes(value) ? value : ''; }
    catch { return ''; }
  }
  function save(key, value) {
    try { if (value) localStorage.setItem(key, value); else localStorage.removeItem(key); } catch {}
  }
  function init() {
    const controls = [...document.querySelectorAll('[data-ghcn-reader-controls]')];
    if (!controls.length) return;
    let size = read(sizeKey, sizes), font = read(fontKey, faces);
    const targets = new Set();
    for (const root of controls) {
      const selector = root.dataset.contentSelector || '.ghcn-article-content';
      try {
        const target = root.parentElement?.querySelector(selector) || document.querySelector(selector);
        if (target) targets.add(target);
      } catch {}
    }
    function apply(keepPosition) {
      const anchor = keepPosition && [...targets].flatMap(t => [...t.querySelectorAll('p,li,h2,h3')]).find(p => {
        const box = p.getBoundingClientRect();
        return box.bottom > 0 && box.top < innerHeight / 2;
      });
      const top = anchor && anchor.getBoundingClientRect().top;
      for (const t of targets) {
        if (size) t.dataset.ghcnFontSize = size; else delete t.dataset.ghcnFontSize;
        if (font) t.dataset.ghcnFontFamily = font; else delete t.dataset.ghcnFontFamily;
      }
      for (const root of controls) {
        root.dataset.sizeValue = size || 'md';
        root.dataset.fontValue = font || 'default';
        for (const b of root.querySelectorAll('[data-reader-size]')) b.setAttribute('aria-pressed', String(b.dataset.readerSize === root.dataset.sizeValue));
        for (const b of root.querySelectorAll('[data-reader-font]')) b.setAttribute('aria-pressed', String(b.dataset.readerFont === root.dataset.fontValue));
      }
      if (anchor) window.scrollBy({top:anchor.getBoundingClientRect().top - top, behavior:'instant'});
    }
    for (const root of controls) {
      if (root.dataset.ghcnReaderReady) continue;
      root.dataset.ghcnReaderReady = 'true';
      root.addEventListener('click', event => {
        const btn = event.target.closest('button');
        if (!btn || !root.contains(btn)) return;
        if (btn.hasAttribute('data-reader-reset')) {
          size = font = ''; save(sizeKey, ''); save(fontKey, '');
        } else if (btn.hasAttribute('data-reader-size')) {
          size = sizes.includes(btn.dataset.readerSize) ? btn.dataset.readerSize : ''; save(sizeKey, size);
        } else if (btn.hasAttribute('data-reader-font')) {
          font = faces.includes(btn.dataset.readerFont) ? btn.dataset.readerFont : ''; save(fontKey, font);
        } else return;
        apply(true);
      });
    }
    apply(false);
    window.addEventListener('storage', e => {
      if (e.key && e.key !== sizeKey && e.key !== fontKey) return;
      size = read(sizeKey, sizes); font = read(fontKey, faces); apply(true);
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init, { once:true });
  else init();
})();

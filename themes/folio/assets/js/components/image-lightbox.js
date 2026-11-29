/* ghostcn image-lightbox: click-to-zoom native <dialog> viewer for Ghost Koenig image/gallery cards. */
(() => {
  function init() {
    document.querySelectorAll('[data-ghcn-lightbox]').forEach(root => {
      if (root.dataset.ghcnLightboxReady) return;
      const modal = root.querySelector('dialog');
      const stageImg = root.querySelector('[data-lightbox-img]');
      const captionEl = root.querySelector('[data-lightbox-caption]');
      const counterEl = root.querySelector('[data-lightbox-counter]');
      const prevBtn = root.querySelector('[data-lightbox-prev]');
      const nextBtn = root.querySelector('[data-lightbox-next]');
      if (!modal || !stageImg) return;
      root.dataset.ghcnLightboxReady = 'true';

      let scope = document;
      try {
        const target = document.querySelector(root.dataset.contentSelector || '.ghcn-article-content');
        if (target) scope = target;
      } catch {}

      const images = [...scope.querySelectorAll('.kg-image-card img, .kg-gallery-card img, [data-ghcn-zoomable]')].filter(img => !img.closest('a'));
      if (!images.length) return;
      let current = 0;

      const show = index => {
        current = ((index % images.length) + images.length) % images.length;
        const img = images[current];
        stageImg.src = img.currentSrc || img.src;
        stageImg.alt = img.alt || '';
        const fig = img.closest('figure');
        const cap = fig?.querySelector('figcaption')?.textContent?.trim() || img.alt || '';
        if (captionEl) captionEl.textContent = cap;
        if (counterEl) counterEl.textContent = images.length > 1 ? (current + 1) + ' / ' + images.length : '';
        if (prevBtn) prevBtn.hidden = images.length < 2;
        if (nextBtn) nextBtn.hidden = images.length < 2;
      };

      images.forEach((img, index) => {
        img.classList.add('ghcn-lightbox-trigger');
        img.setAttribute('tabindex', '0');
        img.setAttribute('role', 'button');
        img.setAttribute('aria-label', (img.alt ? img.alt + ' — ' : '') + 'Zoom image');
        const open = () => {
          show(index);
          if (typeof modal.showModal === 'function') modal.showModal();
          else modal.setAttribute('open', '');
        };
        img.addEventListener('click', open);
        img.addEventListener('keydown', event => {
          if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); open(); }
        });
      });

      root.querySelector('[data-lightbox-close]')?.addEventListener('click', () => modal.close());
      prevBtn?.addEventListener('click', () => show(current - 1));
      nextBtn?.addEventListener('click', () => show(current + 1));
      modal.addEventListener('click', event => { if (event.target === modal) modal.close(); });
      modal.addEventListener('keydown', event => {
        if (event.key === 'ArrowLeft' && images.length > 1) { event.preventDefault(); show(current - 1); }
        else if (event.key === 'ArrowRight' && images.length > 1) { event.preventDefault(); show(current + 1); }
      });
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init, { once: true });
  else init();
})();
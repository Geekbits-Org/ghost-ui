(() => {
  function init() {
    document.querySelectorAll('.gh-author-card img.gh-author-avatar').forEach(image => {
      function fallback() {
        const replacement = document.createElement('span');
        replacement.className = 'gh-author-avatar-fallback';
        replacement.setAttribute('aria-hidden','true');
        replacement.textContent = Array.from(image.closest('.gh-author-card')?.querySelector('.gh-author-name')?.textContent.trim() || '?')[0];
        image.replaceWith(replacement);
      }
      if (image.complete && !image.naturalWidth) fallback();
      else image.addEventListener('error',fallback,{once:true});
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init, { once: true });
  else init();
})();

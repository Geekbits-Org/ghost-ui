(() => {
  function init() {
    const key = 'ghcn-cookie-consent';
    const banners = [...document.querySelectorAll('[data-ghcn-cookie]')];
    if (!banners.length || window.ghcnCookiePreferences) return;
    const read = () => {
      try { return localStorage.getItem(key); } catch { return null; }
    };
    let choice = read();
    let opener;
    const announce = () => window.dispatchEvent(new CustomEvent('ghcn:consent', {
      detail: { accepted: choice === 'accepted', choice }
    }));
    window.ghcnCookiePreferences = {
      get choice() { return choice; },
      open() {
        opener = document.activeElement;
        const banner = banners[0];
        banner.hidden = false;
        window.dispatchEvent(new Event('ghcn:preferences-open'));
        banner.querySelector('[data-cookie-choice="' + (choice === 'accepted' ? 'accepted' : 'declined') + '"]')?.focus();
      }
    };
    document.addEventListener('click', event => {
      if (event.target.closest('[data-ghcn-cookie-open]')) {
        event.preventDefault();
        window.ghcnCookiePreferences.open();
      }
    });
    banners.forEach(banner => {
      const demo = banner.dataset.alwaysVisible === 'true';
      banner.hidden = !demo && ['accepted','declined'].includes(choice);
      banner.querySelectorAll('[data-cookie-choice]').forEach(btn => btn.addEventListener('click', () => {
        if (demo) {
          const tpl = banner.dataset.labelPreview || 'Preview only. Choice: {choice}';
          banner.querySelector('[data-cookie-status]').textContent = tpl.replace('{choice}', btn.dataset.cookieChoice);
          return;
        }
        choice = btn.dataset.cookieChoice;
        try { localStorage.setItem(key, choice); } catch {}
        banners.forEach(item => { if (item.dataset.alwaysVisible !== 'true') item.hidden = true; });
        opener?.focus();
        announce();
      }));
    });
    if (banners.some(b => b.dataset.alwaysVisible !== 'true')) announce();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init, { once: true });
  else init();
})();

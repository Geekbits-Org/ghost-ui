/* ghostcn search trigger: opens Ghost native search on Cmd/Ctrl+K or / outside form inputs. */
(() => {
  function isEditable(el) {
    if (!el) return false;
    const tag = el.tagName;
    return tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || el.isContentEditable;
  }

  function init() {
    if (document.documentElement.dataset.ghcnSearchShortcutReady) return;
    document.documentElement.dataset.ghcnSearchShortcutReady = 'true';
    document.addEventListener('keydown', event => {
      const trigger = document.querySelector('[data-ghcn-search-trigger][data-ghost-search]');
      if (!trigger) return;
      const isCmdK = (event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k';
      const isSlash = event.key === '/' && !event.metaKey && !event.ctrlKey && !event.altKey && !isEditable(document.activeElement);
      if (isCmdK || isSlash) {
        event.preventDefault();
        trigger.click();
      }
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init, { once: true });
  else init();
})();
/* ghostcn theme toggle: persists light/dark/system preference, repeat-safe, no dependencies. */
(() => {
  const KEY = 'ghcn-theme';
  const root = document.documentElement;
  const media = window.matchMedia('(prefers-color-scheme: dark)');

  function readPreference() {
    try {
      const saved = localStorage.getItem(KEY);
      if (saved === 'light' || saved === 'dark' || saved === 'system') return saved;
    } catch {}
    if (root.classList.contains('dark-mode') || root.classList.contains('dark')) return 'dark';
    if (root.classList.contains('auto-color')) return 'system';
    return 'light';
  }

  function applyTheme(mode, persist) {
    const resolved = mode === 'system' ? (media.matches ? 'dark' : 'light') : mode;
    root.classList.toggle('auto-color', mode === 'system');
    root.classList.toggle('dark-mode', resolved === 'dark');
    root.classList.toggle('dark', resolved === 'dark');
    root.setAttribute('data-theme', resolved);
    if (persist) {
      try { localStorage.setItem(KEY, mode); } catch {}
    }
    document.querySelectorAll('[data-ghcn-theme-toggle]').forEach(container => {
      container.dataset.mode = mode;
      container.dataset.resolved = resolved;
      container.querySelectorAll('[data-theme-value]').forEach(btn => {
        btn.setAttribute('aria-pressed', String(btn.dataset.themeValue === mode));
      });
      const cycle = container.querySelector('[data-theme-cycle]');
      if (cycle) {
        const next = resolved === 'dark' ? 'light' : 'dark';
        cycle.setAttribute('aria-label', 'Switch to ' + next + ' theme');
        const label = cycle.querySelector('[data-theme-label]');
        if (label) label.textContent = resolved === 'dark' ? 'Dark' : 'Light';
      }
    });
  }

  function init() {
    const mode = readPreference();
    applyTheme(mode, false);
    document.querySelectorAll('[data-ghcn-theme-toggle]').forEach(container => {
      if (container.dataset.ghcnThemeReady) return;
      container.dataset.ghcnThemeReady = 'true';
      container.querySelectorAll('[data-theme-value]').forEach(btn => {
        btn.addEventListener('click', () => applyTheme(btn.dataset.themeValue, true));
      });
      const cycle = container.querySelector('[data-theme-cycle]');
      if (cycle) {
        cycle.addEventListener('click', () => {
          const isDark = root.classList.contains('dark-mode') || root.classList.contains('dark');
          applyTheme(isDark ? 'light' : 'dark', true);
        });
      }
    });
    media.addEventListener?.('change', () => {
      if (readPreference() === 'system') applyTheme('system', false);
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init, { once: true });
  else init();
})();
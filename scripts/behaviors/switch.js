(() => {
  function init() {
    // Device-only preferences never imply that a member account changed.
    document.querySelectorAll('input[data-ghcn-storage]').forEach(field => {
      if (field.dataset.ghcnStorageReady) return;
      field.dataset.ghcnStorageReady = 'true';
      const key = 'ghcn-switch:' + field.dataset.ghcnStorage;
      const sync = value => {
        if (value === '1' || value === '0') field.checked = value === '1';
      };
      try { sync(localStorage.getItem(key)); } catch {}
      field.addEventListener('change', () => {
        try { localStorage.setItem(key, field.checked ? '1' : '0'); } catch {}
        document.querySelectorAll('input[data-ghcn-storage]').forEach(peer => {
          if (peer.dataset.ghcnStorage === field.dataset.ghcnStorage) peer.checked = field.checked;
        });
      });
      window.addEventListener('storage', event => { if (event.key === key) sync(event.newValue); });
    });
    document.querySelectorAll('input[data-ghcn-save]').forEach(field => {
      if (field.dataset.ghcnSaveReady) return;
      field.dataset.ghcnSaveReady = 'true';
      const root = field.closest('.ghcn-ui-switch');
      const savingText = root?.dataset.labelSaving || 'Saving…';
      const savedText = root?.dataset.labelSaved || 'Saved';
      const errorText = root?.dataset.labelError || 'Could not save. Toggle to retry.';
      const message = field.closest('label').querySelector('[data-ghcn-save-status]');
      let saving = false;
      field.addEventListener('click', e => { if (saving) e.preventDefault(); });
      field.addEventListener('change', async () => {
        const value = field.checked;
        const jobs = [];
        field.dispatchEvent(new CustomEvent('ghcn:save', {bubbles:true, detail:{
          key:field.dataset.ghcnSave, value, waitUntil:job => jobs.push(Promise.resolve(job))
        }}));
        if (!jobs.length) return;
        saving = true;
        field.setAttribute('aria-busy','true');
        message.textContent = savingText;
        try {
          await Promise.all(jobs);
          message.textContent = savedText;
        } catch {
          field.checked = !value;
          message.textContent = errorText;
        } finally {
          field.removeAttribute('aria-busy');
          saving = false;
        }
      });
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init, { once: true });
  else init();
})();

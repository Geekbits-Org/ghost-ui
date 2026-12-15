(() => {
  function init() {
    const controls = [...document.querySelectorAll('[data-ghcn-load-more]')];
    controls.forEach((root, index) => {
      const button = root.querySelector('[data-load-more-btn]');
      if (!button || root.dataset.ghcnLoadMoreReady) return;
      root.dataset.ghcnLoadMoreReady = 'true';
      const status = root.querySelector('[data-load-more-status]');
      const idle = button.textContent;
      const selector = root.dataset.target || '[data-ghcn-feed], .ghcn-post-grid__grid, .ghcn-post-list__items, .ghcn-issue-archive__list';
      function feed(doc, control) {
        let candidates;
        try { candidates = [...doc.querySelectorAll(selector)]; } catch { return null; }
        if (candidates.length === 1) return candidates[0];
        return candidates.filter(el => el.compareDocumentPosition(control) & Node.DOCUMENT_POSITION_FOLLOWING).pop();
      }
      const fallback = document.createElement('a');
      fallback.textContent = root.dataset.labelFallback || 'Open next page';
      fallback.hidden = true;
      root.append(fallback);
      const loadedTpl = root.dataset.labelLoaded || 'Loaded {count} more stories.';
      const doneText = root.dataset.labelDone || 'All stories loaded.';
      const errorText = root.dataset.labelError || 'Could not load stories. Try again or use the next page.';
      button.addEventListener('click', async event => {
        if (event.defaultPrevented || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button) return;
        if (button.hasAttribute('aria-busy')) { event.preventDefault(); return; }
        const target = feed(document, root);
        if (!target || button.origin !== location.origin) return;
        event.preventDefault();
        const href = button.href;
        button.setAttribute('aria-busy', 'true');
        button.dataset.loading = 'true';
        button.textContent = root.dataset.loadingLabel || 'Loading…';
        status.textContent = button.textContent;
        status.classList.add('ghcn-sr-only');
        fallback.hidden = true;
        const controller = new AbortController();
        const timeout = setTimeout(() => controller.abort(), 15000);
        try {
          const response = await fetch(href, { credentials: 'same-origin', signal: controller.signal });
          if (!response.ok || (response.url && new URL(response.url).origin !== location.origin)) throw Error();
          const doc = new DOMParser().parseFromString(await response.text(), 'text/html');
          const incomingControls = [...doc.querySelectorAll('[data-ghcn-load-more]')];
          const next = root.dataset.feedId
            ? incomingControls.find(control => control.dataset.feedId === root.dataset.feedId)
            : incomingControls[index];
          // A final page has no next link. Keep its feed identity when the
          // server swaps the order of independent lists.
          const end = root.dataset.feedId && [...doc.querySelectorAll('[data-ghcn-feed-end]')]
            .find(marker => marker.dataset.ghcnFeedEnd === root.dataset.feedId);
          if (root.dataset.feedId && !next && !end && doc.querySelectorAll(selector).length !== 1) throw Error();
          const incoming = feed(doc, next || end || doc.body.lastElementChild || doc.body);
          if (!incoming?.children.length || incoming.tagName !== target.tagName) throw Error();
          const expected = target.firstElementChild?.tagName;
          if ([...incoming.children].some(item => (expected && item.tagName !== expected)
            || !item.querySelector('a[href]') || item.matches('script,iframe,object'))) throw Error();
          const more = next?.querySelector('[data-load-more-btn]')?.getAttribute('href');
          const url = more ? new URL(more, href) : null;
          if (url && (url.href === href || url.origin !== location.origin)) throw Error();
          const items = [...incoming.children].map(item => document.importNode(item, true));
          const focus = document.activeElement === button;
          target.append(...items);
          target.dispatchEvent(new CustomEvent('ghcn:appended', { bubbles: true, detail: { items } }));
          if (url) button.href = url.href;
          status.textContent = url ? loadedTpl.replace('{count}', String(items.length)) : doneText;
          if (focus) {
            const first = items[0].querySelector('h2 a,h3 a,.ghcn-issue-archive__link,a:not([tabindex="-1"])') || items[0];
            if (!first.matches('a,button,[tabindex]')) first.tabIndex = -1;
            first.focus({ preventScroll: true });
            items[0].scrollIntoView({ block: 'nearest' });
          }
          button.hidden = !url;
          if (!url) status.classList.remove('ghcn-sr-only');
        } catch {
          status.textContent = errorText;
          status.classList.remove('ghcn-sr-only');
          fallback.href = href;
          fallback.hidden = false;
        } finally {
          clearTimeout(timeout);
          button.removeAttribute('aria-busy');
          delete button.dataset.loading;
          button.textContent = idle;
        }
      });
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init, { once: true });
  else init();
})();

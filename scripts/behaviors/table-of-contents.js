/* ghostcn table of contents: no dependencies, no HTML injection, repeat-safe. */
(() => {
  function setCurrent(group, index) {
    if (index === group.current) return;
    group.views.forEach(links => {
      links[group.current]?.removeAttribute('aria-current');
      links[index]?.setAttribute('aria-current', 'location');
    });
    group.current = index;
  }

  function currentFromScroll(group) {
    const { headings } = group;
    const offset = Math.max(0, parseFloat(getComputedStyle(headings[0]).scrollMarginBlockStart) || 0);
    const limit = Math.min(offset + 4, window.innerHeight / 2);
    let index = -1;
    for (let i = 0; i < headings.length; i++) {
      if (headings[i].getBoundingClientRect().top > limit) break;
      index = i;
    }
    // The final heading may never reach the activation line on a short section.
    const page = document.scrollingElement;
    if (page && page.scrollHeight > page.clientHeight + 2 &&
      page.scrollTop + page.clientHeight >= page.scrollHeight - 2 &&
      headings.at(-1).getBoundingClientRect().top < window.innerHeight) {
      index = headings.length - 1;
    }
    setCurrent(group, index);
  }

  const init = () => {
    const groups = new Map();
    const used = new Set([...document.querySelectorAll('[id]')].map(el => el.id));
    document.querySelectorAll('[data-ghcn-toc]').forEach(nav => {
      if (nav.dataset.ghcnTocReady) return;
      let content;
      try { content = document.querySelector(nav.dataset.tocContent); } catch { return; }
      if (!content) return;
      const list = nav.querySelector('[data-toc-list]');
      if (!list) return;
      let group = groups.get(content);
      if (!group) {
        // Editor card UI titles are not article sections.
        const headings = [...content.querySelectorAll('h2, h3')]
          .filter(h => h.textContent.trim() && !h.closest('.kg-card, [hidden], [data-ghcn-toc]'));
        if (!headings.length) return;
        headings.forEach((heading, index) => {
          if (!heading.id) {
            const slug = heading.textContent.toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g, '').replace(/[^\p{L}\p{N}]+/gu, '-').replace(/^-|-$/g, '');
            const base = 'ghcn-' + (slug || 'section-' + (index + 1));
            let id = base, suffix = 2;
            while (used.has(id)) id = base + '-' + suffix++;
            heading.id = id; used.add(id);
          }
          heading.setAttribute('data-ghcn-toc-heading', '');
        });
        group = { headings, views: [], current: -1, jumpY: null };
        groups.set(content, group);
      }
      const minimum = Number(nav.dataset.minWords) || 0;
      if (group.headings.length < Math.max(1, Number(nav.dataset.minHeadings) || 2)) return;
      if (minimum && content.textContent.trim().split(/\s+/u).length < minimum) return;
      const links = group.headings.map((heading, index) => {
        const item = document.createElement('li');
        item.className = 'ghcn-toc__item' + (heading.tagName === 'H3' ? ' ghcn-toc__item--nested' : '');
        const link = document.createElement('a');
        link.className = 'ghcn-toc__link';
        if (nav.dataset.linkClass) nav.dataset.linkClass.split(/\s+/).filter(Boolean).forEach(value => link.classList.add(value));
        link.href = '#' + encodeURIComponent(heading.id);
        link.textContent = heading.textContent.trim();
        link.addEventListener('click', event => {
          if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
          event.preventDefault();
          heading.scrollIntoView({ behavior: 'instant', block: 'start' });
          if (!heading.hasAttribute('tabindex')) {
            heading.setAttribute('tabindex', '-1');
            heading.addEventListener('blur', () => heading.removeAttribute('tabindex'), { once: true });
          }
          heading.focus({ preventScroll: true });
          try { history.replaceState(null, '', '#' + encodeURIComponent(heading.id)); } catch {}
          group.jumpY = window.scrollY;
          setCurrent(group, index);
        });
        item.append(link); list.append(item);
        return link;
      });
      group.views.push(links);
      const title = nav.querySelector('.ghcn-toc__title');
      if (title && nav.hasAttribute('data-collapsible')) {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.append(...title.childNodes);
        title.append(btn);
        let id = 'ghcn-outline-' + used.size;
        while (used.has(id)) id += '-1';
        used.add(id); list.id = id;
        btn.setAttribute('aria-controls', id);
        const expand = value => { list.hidden = !value; btn.setAttribute('aria-expanded', String(value)); };
        expand(!matchMedia('(max-width: 639px)').matches);
        btn.addEventListener('click', () => expand(list.hidden));
      }
      nav.dataset.ghcnTocReady = 'true'; nav.hidden = false;
    });
    if (!groups.size) return;

    function syncHash() {
      let id = '';
      try { id = decodeURIComponent(location.hash.slice(1)); } catch {}
      groups.forEach(group => {
        const index = group.headings.findIndex(heading => heading.id === id);
        group.jumpY = index < 0 ? null : window.scrollY;
        if (index < 0) currentFromScroll(group);
        else setCurrent(group, index);
      });
    }

    let frame = 0;
    const schedule = () => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        groups.forEach(group => {
          if (group.jumpY !== null && Math.abs(group.jumpY - window.scrollY) < 2) return;
          group.jumpY = null;
          currentFromScroll(group);
        });
      });
    };
    syncHash();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    window.addEventListener('load', schedule, { once: true });
    window.addEventListener('hashchange', syncHash);
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init, { once: true }); else init();
})();

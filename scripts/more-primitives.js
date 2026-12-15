const { applyStyleSlots } = require('./component-styling');
const { token, surface, cardTitle, focusWithin } = require('./component-defaults');

const choice = (key, values, fallback = 'default') => values
  .filter(value => value !== fallback)
  .reduceRight((otherwise, value) => `{{#match ${key} "${value}"}}${value}{{else}}${otherwise}{{/match}}`, fallback);

const sizes = ['sm', 'default', 'lg'];
const base = selector => `${selector} { box-sizing: border-box; font-family: inherit; font-size: ${token('text-body')}; line-height: 1.5; color: var(--foreground); }
${selector} *, ${selector} *::before, ${selector} *::after { box-sizing: border-box; }
${focusWithin(selector)}`;
const control = `min-height: ${token('control-height')}; padding: ${token('control-padding')}; border-radius: ${token('radius-field')}; font-size: ${token('text-small')}; line-height: 1.4;`;

function uiComponent({ name, description, markup, css, slots, parameters, scripts = [], notes }) {
  return applyStyleSlots({
    name,
    type: 'components:ui',
    description,
    dependencies: [],
    ghost_version: '>=5.0.0',
    parameters,
    files: [
      { name: `${name}.hbs`, type: 'partial', target: `partials/components/${name}.hbs`, content: markup },
      { name: `${name}.css`, type: 'style', target: `assets/css/components/${name}.css`, content: css },
      ...scripts
    ],
    gscan: { rules_satisfied: ['GS010-PJ-VALID'], notes: notes || 'Self-contained Ghostcn UI primitive.' }
  }, slots);
}

// 1. callout
const noteIcon = '<svg class="ghcn-callout__icon" aria-hidden="true" viewBox="0 0 20 20" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><circle cx="10" cy="10" r="7.5"/><path d="M10 9v4.5M10 6.25h.01"/></svg>';
const tipIcon = '<svg class="ghcn-callout__icon" aria-hidden="true" viewBox="0 0 20 20" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M10 2.5a5 5 0 0 0-3 9c.6.5 1 1.2 1 2h4c0-.8.4-1.5 1-2a5 5 0 0 0-3-9Z"/><path d="M8 16h4M8.75 18h2.5"/></svg>';
const warnIcon = '<svg class="ghcn-callout__icon" aria-hidden="true" viewBox="0 0 20 20" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M8.7 3.4 2.3 14.5a1.5 1.5 0 0 0 1.3 2.25h12.8a1.5 1.5 0 0 0 1.3-2.25L11.3 3.4a1.5 1.5 0 0 0-2.6 0Z"/><path d="M10 8v3.5M10 14h.01"/></svg>';
const dangerIcon = '<svg class="ghcn-callout__icon" aria-hidden="true" viewBox="0 0 20 20" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><circle cx="10" cy="10" r="7.5"/><path d="m7.5 7.5 5 5M12.5 7.5l-5 5"/></svg>';

const callout = uiComponent({
  name: 'callout',
  description: 'Editorial callout box with semantic note, tip, warning, and danger accents.',
  markup: `<aside class="ghcn-callout" data-variant="${choice('variant', ['note', 'tip', 'warning', 'danger'], 'note')}">
  <div class="ghcn-callout__icon-wrap">
    {{#match variant "tip"}}${tipIcon}{{else}}{{#match variant "warning"}}${warnIcon}{{else}}{{#match variant "danger"}}${dangerIcon}{{else}}${noteIcon}{{/match}}{{/match}}{{/match}}
  </div>
  <div class="ghcn-callout__body">
    {{#if heading}}<p class="ghcn-callout__title">{{heading}}</p>{{/if}}
    <div class="ghcn-callout__content">{{#> @partial-block}}{{#if body}}<p>{{body}}</p>{{else}}<p>Highlight an important takeaway, editorial note, or reader tip.</p>{{/if}}{{/@partial-block}}</div>
  </div>
</aside>`,
  css: `${base('.ghcn-callout')}
.ghcn-callout { display: flex; align-items: flex-start; gap: 12px; margin-block: 20px; padding: 16px 18px; border: 1px solid var(--border); border-inline-start: 3px solid var(--ghcn-mark, var(--primary)); border-radius: ${token('panel-radius')}; background: var(--card); color: var(--card-foreground); }
.ghcn-callout__icon-wrap { flex: 0 0 auto; display: inline-flex; margin-top: 2px; color: var(--ghcn-link, var(--primary)); }
.ghcn-callout:where([data-variant="tip"]) { border-inline-start-color: var(--success, #15803d); background: color-mix(in srgb, var(--success, #15803d) 7%, var(--card)); }
.ghcn-callout:where([data-variant="tip"]) .ghcn-callout__icon-wrap { color: var(--success, #15803d); }
.ghcn-callout:where([data-variant="warning"]) { border-inline-start-color: #d97706; background: color-mix(in srgb, #d97706 8%, var(--card)); }
.ghcn-callout:where([data-variant="warning"]) .ghcn-callout__icon-wrap { color: #b45309; }
:is(.dark, .dark-mode, [data-theme="dark"]) .ghcn-callout:where([data-variant="warning"]) .ghcn-callout__icon-wrap { color: #fbbf24; }
.ghcn-callout:where([data-variant="danger"]) { border-inline-start-color: var(--destructive); background: color-mix(in srgb, var(--destructive) 8%, var(--card)); }
.ghcn-callout:where([data-variant="danger"]) .ghcn-callout__icon-wrap { color: var(--destructive); }
.ghcn-callout__body { min-width: 0; flex: 1; }
.ghcn-callout__title { margin: 0 0 4px; font-size: ${token('text-small')}; font-weight: 700; color: var(--foreground); }
.ghcn-callout__content { font-size: ${token('text-small')}; color: var(--muted-foreground); }
.ghcn-callout__content > :first-child { margin-top: 0; }
.ghcn-callout__content > :last-child { margin-bottom: 0; }
`,
  slots: { class: ['ghcn-callout'], titleClass: ['ghcn-callout__title'], contentClass: ['ghcn-callout__content'] },
  parameters: {
    variant: { description: 'Semantic tone and icon.', options: ['note', 'tip', 'warning', 'danger'], default: 'note' },
    heading: { description: 'Optional callout title.' },
    body: { description: 'Escaped text content when not used as a partial block.' }
  }
});

// 2. tabs
const tabsScript = `/* ghostcn tabs: accessible WAI-ARIA tablist with arrow-key navigation and zero-JS fallback. */
(() => {
  function init() {
    document.querySelectorAll('[data-ghcn-tabs]').forEach(root => {
      if (root.dataset.ghcnTabsReady) return;
      const buttons = [...root.querySelectorAll('[data-tab-trigger]')];
      const panels = [...root.querySelectorAll('[data-tab-panel]')];
      if (!buttons.length || !panels.length) return;
      root.dataset.ghcnTabsReady = 'true';
      const uid = 'ghcn-tabs-' + [...document.querySelectorAll('[data-ghcn-tabs]')].indexOf(root);
      buttons.forEach((btn, index) => {
        const panel = panels[index];
        btn.id = uid + '-tab-' + index;
        panel.id = uid + '-panel-' + index;
        btn.setAttribute('aria-controls', panel.id);
        panel.setAttribute('aria-labelledby', btn.id);
        panel.tabIndex = 0;
      });
      const activate = (index, focus) => {
        const idx = ((index % buttons.length) + buttons.length) % buttons.length;
        const last = buttons.find(btn => btn.getAttribute('aria-selected') === 'true');
        const active = buttons[idx];
        if (last && active !== last && root.dataset.variant === 'default' && active.animate && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
          const from = last.getBoundingClientRect(), to = active.getBoundingClientRect();
          if (from.top === to.top && to.width) {
            active.animate([{ transform: 'translateX(' + (from.left - to.left + (from.width - to.width) / 2) + 'px) scaleX(' + from.width / to.width + ')' }, { transform: 'none' }],
              { pseudoElement: '::after', duration: 160, easing: 'cubic-bezier(.2,.75,.22,1)' });
          }
        }
        buttons.forEach((btn, i) => {
          const active = i === idx;
          btn.setAttribute('aria-selected', String(active));
          btn.tabIndex = active ? 0 : -1;
          if (active && focus) btn.focus();
        });
        panels.forEach((panel, i) => { panel.hidden = i !== idx; });
      };
      buttons.forEach((btn, index) => {
        btn.addEventListener('click', () => activate(index, false));
        btn.addEventListener('keydown', event => {
          if (event.key === 'ArrowRight') { event.preventDefault(); activate(index + (getComputedStyle(root).direction === 'rtl' ? -1 : 1), true); }
          else if (event.key === 'ArrowLeft') { event.preventDefault(); activate(index + (getComputedStyle(root).direction === 'rtl' ? 1 : -1), true); }
          else if (event.key === 'Home') { event.preventDefault(); activate(0, true); }
          else if (event.key === 'End') { event.preventDefault(); activate(buttons.length - 1, true); }
        });
      });
      activate(0, false);
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init, { once: true });
  else init();
})();`;

const tabs = uiComponent({
  name: 'tabs',
  description: 'Accessible tabbed panel switcher with underline, pills, and boxed variants plus arrow-key navigation.',
  markup: `<div class="ghcn-tabs" data-ghcn-tabs data-variant="${choice('variant', ['default', 'pills', 'boxed'])}">
  <div class="ghcn-tabs__list" role="tablist" aria-label="{{#if ariaLabel}}{{ariaLabel}}{{else}}Content tabs{{/if}}">
    <button type="button" class="ghcn-tabs__trigger" role="tab" data-tab-trigger aria-selected="true" tabindex="0">{{#if tab1Label}}{{tab1Label}}{{else}}Overview{{/if}}</button>
    {{#if tab2Label}}<button type="button" class="ghcn-tabs__trigger" role="tab" data-tab-trigger aria-selected="false">{{tab2Label}}</button>{{/if}}
    {{#if tab3Label}}<button type="button" class="ghcn-tabs__trigger" role="tab" data-tab-trigger aria-selected="false">{{tab3Label}}</button>{{/if}}
  </div>
  <div class="ghcn-tabs__panel" role="tabpanel" data-tab-panel>
    {{#> @partial-block}}{{#if tab1Body}}<p>{{tab1Body}}</p>{{else}}<p>Use tabs to organize related content without cluttering the page.</p>{{/if}}{{/@partial-block}}
  </div>
  {{#if tab2Label}}
  <div class="ghcn-tabs__panel" role="tabpanel" data-tab-panel>
    {{#if tab2Body}}<p>{{tab2Body}}</p>{{/if}}
  </div>
  {{/if}}
  {{#if tab3Label}}
  <div class="ghcn-tabs__panel" role="tabpanel" data-tab-panel>
    {{#if tab3Body}}<p>{{tab3Body}}</p>{{/if}}
  </div>
  {{/if}}
</div>`,
  css: `${base('.ghcn-tabs')}
.ghcn-tabs { width: 100%; }
.ghcn-tabs__list { display: flex; flex-wrap: wrap; align-items: center; gap: 4px; border-bottom: 1px solid var(--border); }
.ghcn-tabs:where([data-variant="pills"]) .ghcn-tabs__list { border-bottom: 0; gap: 6px; }
.ghcn-tabs:where([data-variant="boxed"]) .ghcn-tabs__list { display: inline-flex; border-bottom: 0; padding: 4px; border: 1px solid var(--border); border-radius: ${token('control-radius')}; background: var(--secondary); }
.ghcn-tabs__trigger { position: relative; padding: 9px 14px; border: 1px solid transparent; border-bottom: 2px solid transparent; margin-bottom: -1px; background: transparent; color: var(--muted-foreground); font: inherit; font-size: ${token('text-small')}; font-weight: 600; cursor: pointer; transition: color 150ms ease, background-color 150ms ease, border-color 150ms ease; }
.ghcn-tabs__trigger:hover { color: var(--foreground); }
.ghcn-tabs__trigger[aria-selected="true"] { color: var(--foreground); border-bottom-color: var(--ghcn-mark, var(--primary)); }
.ghcn-tabs:where([data-variant="pills"]) .ghcn-tabs__trigger { margin-bottom: 0; padding: 6px 13px; border-radius: 9999px; border: 1px solid transparent; }
.ghcn-tabs:where([data-variant="pills"]) .ghcn-tabs__trigger[aria-selected="true"] { background: var(--primary); color: var(--primary-foreground); border-color: transparent; }
.ghcn-tabs:where([data-variant="boxed"]) .ghcn-tabs__trigger { margin-bottom: 0; padding: 6px 13px; border-radius: calc(${token('control-radius')} - 2px); border: 1px solid transparent; }
.ghcn-tabs:where([data-variant="boxed"]) .ghcn-tabs__trigger[aria-selected="true"] { background: var(--background); color: var(--foreground); border-color: var(--border); box-shadow: 0 1px 2px #0001; }
.ghcn-tabs__panel { padding-top: 16px; color: var(--muted-foreground); font-size: ${token('text-small')}; }
.ghcn-tabs__panel[hidden] { display: none; }
.ghcn-tabs__panel > :first-child { margin-top: 0; }
.ghcn-tabs__panel > :last-child { margin-bottom: 0; }
@media (prefers-reduced-motion: reduce) { .ghcn-tabs__trigger { transition: none; } }
`,
  slots: { class: ['ghcn-tabs'], listClass: ['ghcn-tabs__list'], triggerClass: ['ghcn-tabs__trigger'], panelClass: ['ghcn-tabs__panel'] },
  parameters: {
    variant: { description: 'Tab bar treatment (underline default, pills, or boxed).', options: ['default', 'pills', 'boxed'], default: 'default' },
    ariaLabel: { description: 'Accessible label for the tablist.', default: 'Content tabs' },
    tab1Label: { description: 'First tab label.', default: 'Overview' },
    tab1Body: { description: 'First tab escaped text body.' },
    tab2Label: { description: 'Optional second tab label.' },
    tab2Body: { description: 'Second tab escaped text body.' },
    tab3Label: { description: 'Optional third tab label.' },
    tab3Body: { description: 'Third tab escaped text body.' }
  },
  scripts: [{ name: 'tabs.js', type: 'js', target: 'assets/js/components/tabs.js', content: tabsScript }]
});

// 3. dialog
const dialogScript = `/* ghostcn dialog: native HTML <dialog> modal with backdrop click and Escape support. */
(() => {
  function init() {
    document.querySelectorAll('[data-ghcn-dialog]').forEach(wrapper => {
      if (wrapper.dataset.ghcnDialogReady) return;
      const modal = wrapper.querySelector('dialog');
      const openBtn = wrapper.querySelector('[data-dialog-open]');
      if (!modal || !openBtn) return;
      wrapper.dataset.ghcnDialogReady = 'true';
      openBtn.addEventListener('click', () => {
        if (typeof modal.showModal === 'function') modal.showModal();
        else modal.setAttribute('open', '');
      });
      wrapper.querySelectorAll('[data-dialog-close]').forEach(btn => {
        btn.addEventListener('click', () => modal.close());
      });
      modal.addEventListener('click', event => {
        if (event.target === modal) modal.close();
      });
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init, { once: true });
  else init();
})();`;

const dialog = uiComponent({
  name: 'dialog',
  description: 'Accessible native HTML dialog modal with backdrop click, Escape key close, and customizable content.',
  markup: `<div class="ghcn-dialog-root" data-ghcn-dialog data-variant="${choice('variant', ['default', 'centered', 'sheet'])}">
  <button type="button" class="ghcn-dialog__trigger ghcn-button ghcn-button--outline" data-dialog-open>{{#if triggerText}}{{triggerText}}{{else}}Open dialog{{/if}}</button>
  <dialog class="ghcn-dialog" aria-label="{{#if heading}}{{heading}}{{else}}Dialog{{/if}}">
    <div class="ghcn-dialog__surface">
      <div class="ghcn-dialog__header">
        <div class="ghcn-dialog__headings">
          {{#if heading}}<h3 class="ghcn-dialog__title">{{heading}}</h3>{{/if}}
          {{#if description}}<p class="ghcn-dialog__description">{{description}}</p>{{/if}}
        </div>
        <button type="button" class="ghcn-dialog__close" data-dialog-close aria-label="Close dialog">
          <svg aria-hidden="true" viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round"><path d="M4 4l8 8M12 4l-8 8"/></svg>
        </button>
      </div>
      <div class="ghcn-dialog__content">{{#> @partial-block}}{{#if body}}<p>{{body}}</p>{{/if}}{{/@partial-block}}</div>
      {{#if actionText}}
      <div class="ghcn-dialog__footer">
        <button type="button" class="ghcn-button ghcn-button--outline" data-dialog-close>Cancel</button>
        {{#if actionHref}}<a class="ghcn-button" href="{{actionHref}}"{{#if dataPortal}} data-portal="{{dataPortal}}"{{/if}}>{{actionText}}</a>{{else}}<button type="button" class="ghcn-button" data-dialog-close>{{actionText}}</button>{{/if}}
      </div>
      {{/if}}
    </div>
  </dialog>
</div>`,
  css: `${base('.ghcn-dialog-root')}
.ghcn-dialog-root { display: inline-block; }
.ghcn-dialog { padding: 0; border: 0; background: transparent; color: var(--card-foreground); max-width: min(100% - 32px, 480px); width: 100%; overflow: visible; }
.ghcn-dialog::backdrop { background: rgba(0, 0, 0, 0.55); backdrop-filter: blur(2px); }
.ghcn-dialog__surface { ${surface} padding: ${token('panel-padding')}; box-shadow: 0 20px 50px rgba(0, 0, 0, 0.22); }
.ghcn-dialog-root:where([data-variant="centered"]) .ghcn-dialog__surface { text-align: center; }
.ghcn-dialog-root:where([data-variant="centered"]) .ghcn-dialog__header { justify-content: center; position: relative; }
.ghcn-dialog-root:where([data-variant="centered"]) .ghcn-dialog__close { position: absolute; right: 0; top: 0; }
.ghcn-dialog-root:where([data-variant="centered"]) .ghcn-dialog__footer { justify-content: center; }
.ghcn-dialog-root:where([data-variant="sheet"]) .ghcn-dialog { margin: auto 0 0 auto; max-width: min(100%, 420px); height: 100%; max-height: 100dvh; }
.ghcn-dialog-root:where([data-variant="sheet"]) .ghcn-dialog__surface { height: 100%; border-radius: 0; border-right: 0; border-block: 0; display: flex; flex-direction: column; }
.ghcn-dialog__header { display: flex; align-items: flex-start; justify-content: space-between; gap: 12px; margin-bottom: 12px; }
.ghcn-dialog__headings { min-width: 0; }
.ghcn-dialog__title { ${cardTitle} margin: 0; }
.ghcn-dialog__description { margin: 4px 0 0; color: var(--muted-foreground); font-size: ${token('text-small')}; }
.ghcn-dialog__close { display: inline-flex; align-items: center; justify-content: center; width: 32px; height: 32px; flex: 0 0 auto; border: 1px solid transparent; border-radius: ${token('control-radius')}; background: transparent; color: var(--muted-foreground); cursor: pointer; }
.ghcn-dialog__close:hover { background: var(--muted); color: var(--foreground); }
.ghcn-dialog__content { font-size: ${token('text-small')}; color: var(--muted-foreground); }
.ghcn-dialog__content:empty { display: none; }
.ghcn-dialog__content > :first-child { margin-top: 0; }
.ghcn-dialog__content > :last-child { margin-bottom: 0; }
.ghcn-dialog__footer { display: flex; flex-wrap: wrap; justify-content: flex-end; gap: 8px; margin-top: 20px; padding-top: 16px; border-top: 1px solid var(--border); }
`,
  slots: { class: ['ghcn-dialog-root'], triggerClass: ['ghcn-dialog__trigger'], surfaceClass: ['ghcn-dialog__surface'], titleClass: ['ghcn-dialog__title'], contentClass: ['ghcn-dialog__content'] },
  parameters: {
    variant: { description: 'Dialog layout style.', options: ['default', 'centered', 'sheet'], default: 'default' },
    triggerText: { description: 'Label for the trigger button.', default: 'Open dialog' },
    heading: { description: 'Dialog heading.' },
    description: { description: 'Short subtitle under the heading.' },
    body: { description: 'Escaped text body when not called as a partial block.' },
    actionText: { description: 'Optional primary action label in the footer.' },
    actionHref: { description: 'Optional trusted URL for the primary action.' },
    dataPortal: { description: 'Optional Ghost Portal trigger for the primary action link.' }
  },
  scripts: [{ name: 'dialog.js', type: 'js', target: 'assets/js/components/dialog.js', content: dialogScript }]
});

// 4. dropdown
const dropdownScript = `/* ghostcn dropdown: closes native <details> menus on Escape or outside click. */
(() => {
  if (document.documentElement.dataset.ghcnDropdownInit) return;
  document.documentElement.dataset.ghcnDropdownInit = 'true';
  document.addEventListener('click', event => {
    document.querySelectorAll('details[data-ghcn-dropdown][open]').forEach(menu => {
      if (!menu.contains(event.target) || event.target.closest('a[href]')) menu.open = false;
    });
  });
  document.addEventListener('keydown', event => {
    if (event.key !== 'Escape') return;
    document.querySelectorAll('details[data-ghcn-dropdown][open]').forEach(menu => {
      menu.open = false;
      menu.querySelector('summary')?.focus();
    });
  });
})();`;

const dropdown = uiComponent({
  name: 'dropdown',
  description: 'Accessible popover menu built on native details/summary with Escape and outside-click dismissal.',
  markup: `<details class="ghcn-dropdown" data-ghcn-dropdown data-variant="${choice('variant', ['default', 'outline', 'ghost'])}" data-align="${choice('align', ['start', 'end'], 'start')}">
  <summary class="ghcn-dropdown__trigger">
    <span>{{#if label}}{{label}}{{else}}Menu{{/if}}</span>
    <svg class="ghcn-dropdown__chevron" aria-hidden="true" viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="m4 6 4 4 4-4"/></svg>
  </summary>
  <div class="ghcn-dropdown__menu">
    {{#> @partial-block}}
      {{#if item1Label}}<a class="ghcn-dropdown__item" href="{{#if item1Href}}{{item1Href}}{{else}}#{{/if}}">{{item1Label}}</a>{{/if}}
      {{#if item2Label}}<a class="ghcn-dropdown__item" href="{{#if item2Href}}{{item2Href}}{{else}}#{{/if}}">{{item2Label}}</a>{{/if}}
      {{#if item3Label}}<a class="ghcn-dropdown__item" href="{{#if item3Href}}{{item3Href}}{{else}}#{{/if}}">{{item3Label}}</a>{{/if}}
    {{/@partial-block}}
  </div>
</details>`,
  css: `${base('.ghcn-dropdown')}
.ghcn-dropdown { position: relative; display: inline-block; }
.ghcn-dropdown__trigger { display: inline-flex; align-items: center; gap: 6px; min-height: ${token('control-height')}; padding: ${token('control-padding')}; border: 1px solid var(--border); border-radius: ${token('control-radius')}; background: var(--card); color: var(--foreground); font-size: ${token('text-small')}; font-weight: 600; list-style: none; cursor: pointer; transition: background-color 150ms ease, border-color 150ms ease; }
.ghcn-dropdown__trigger::-webkit-details-marker { display: none; }
.ghcn-dropdown__trigger:hover { background: var(--muted); }
.ghcn-dropdown:where([data-variant="outline"]) .ghcn-dropdown__trigger { background: transparent; }
.ghcn-dropdown:where([data-variant="ghost"]) .ghcn-dropdown__trigger { background: transparent; border-color: transparent; }
.ghcn-dropdown:where([data-variant="ghost"]) .ghcn-dropdown__trigger:hover { background: var(--muted); }
.ghcn-dropdown__chevron { color: var(--muted-foreground); transition: transform 160ms ease; }
.ghcn-dropdown[open] > .ghcn-dropdown__trigger .ghcn-dropdown__chevron { transform: rotate(180deg); }
.ghcn-dropdown__menu { ${surface} position: absolute; top: calc(100% + 6px); left: 0; z-index: 40; min-width: 190px; padding: 6px; background: var(--popover); color: var(--popover-foreground); box-shadow: 0 12px 28px rgba(0, 0, 0, 0.14); display: grid; gap: 2px; }
.ghcn-dropdown:where([data-align="end"]) .ghcn-dropdown__menu { left: auto; right: 0; }
.ghcn-dropdown__item { display: flex; align-items: center; gap: 8px; padding: 8px 10px; border-radius: calc(${token('control-radius')} - 2px); color: var(--popover-foreground); font-size: ${token('text-small')}; font-weight: 500; text-decoration: none; transition: background-color 120ms ease; }
.ghcn-dropdown__item:hover { background: var(--muted); }
@media (prefers-reduced-motion: reduce) { .ghcn-dropdown__trigger, .ghcn-dropdown__chevron, .ghcn-dropdown__item { transition: none; } }
`,
  slots: { class: ['ghcn-dropdown'], triggerClass: ['ghcn-dropdown__trigger'], menuClass: ['ghcn-dropdown__menu'] },
  parameters: {
    variant: { description: 'Trigger button treatment.', options: ['default', 'outline', 'ghost'], default: 'default' },
    align: { description: 'Menu horizontal alignment.', options: ['start', 'end'], default: 'start' },
    label: { description: 'Trigger button text.', default: 'Menu' },
    item1Label: { description: 'First link label (or pass custom links in a partial block).' },
    item1Href: { description: 'First link URL.' },
    item2Label: { description: 'Second link label.' },
    item2Href: { description: 'Second link URL.' },
    item3Label: { description: 'Third link label.' },
    item3Href: { description: 'Third link URL.' }
  },
  scripts: [{ name: 'dropdown.js', type: 'js', target: 'assets/js/components/dropdown.js', content: dropdownScript }]
});

// 5. separator
const separator = uiComponent({
  name: 'separator',
  description: 'Editorial horizontal divider with solid, dashed, and labeled variants.',
  markup: `{{#if label}}
<div class="ghcn-separator" data-variant="labeled" role="separator" aria-label="{{label}}">
  <span class="ghcn-separator__line" aria-hidden="true"></span>
  <span class="ghcn-separator__label">{{label}}</span>
  <span class="ghcn-separator__line" aria-hidden="true"></span>
</div>
{{else}}
<hr class="ghcn-separator"{{#if decorative}} aria-hidden="true"{{/if}} data-variant="${choice('variant', ['default', 'dashed', 'ornament'])}" />
{{/if}}`,
  css: `${base('.ghcn-separator')}
.ghcn-separator { margin-block: 28px; width: 100%; }
hr.ghcn-separator { height: 0; border: 0; border-top: 1px solid var(--border); }
hr.ghcn-separator:where([data-variant="dashed"]) { border-top-style: dashed; }
hr.ghcn-separator:where([data-variant="ornament"]) { border-top: 0; text-align: center; height: auto; overflow: visible; }
hr.ghcn-separator:where([data-variant="ornament"])::before { content: "· · ·"; color: var(--muted-foreground); letter-spacing: 0.5em; font-size: 16px; }
div.ghcn-separator { display: flex; align-items: center; gap: 14px; }
.ghcn-separator__line { flex: 1; height: 1px; background: var(--border); }
.ghcn-separator__label { color: var(--muted-foreground); font-size: ${token('text-meta')}; font-weight: 600; letter-spacing: 0.06em; text-transform: uppercase; white-space: nowrap; }
`,
  slots: { class: ['ghcn-separator'] },
  parameters: {
    variant: { description: 'Line style (ignored when label is provided).', options: ['default', 'dashed', 'ornament'], default: 'default' },
    label: { description: 'Optional centered label text between divider rules.' }
  }
});

// 6. empty-state
const emptyState = uiComponent({
  name: 'empty-state',
  description: 'Reusable empty state block with icon, title, message, and optional call-to-action button.',
  markup: `<div class="ghcn-empty-state" data-variant="${choice('variant', ['default', 'dashed', 'minimal'])}">
  <span class="ghcn-empty-state__icon" aria-hidden="true">
    <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20"/></svg>
  </span>
  <h3 class="ghcn-empty-state__title">{{#if heading}}{{heading}}{{else}}{{#match reason "search"}}No matching stories{{else match reason "filtered"}}No stories match these filters{{else}}Nothing here yet{{/match}}{{/if}}</h3>
  <p class="ghcn-empty-state__description">{{#if description}}{{description}}{{else}}{{#match reason "search"}}Try a shorter search or check your spelling.{{else match reason "filtered"}}Remove a filter to see more stories.{{else}}New stories will appear here as soon as they are published.{{/match}}{{/if}}</p>
  {{#if actionText}}<div class="ghcn-empty-state__actions"><a class="ghcn-button ghcn-button--outline" href="{{#if actionHref}}{{actionHref}}{{else}}{{@site.url}}{{/if}}">{{actionText}}</a></div>{{/if}}
</div>`,
  css: `${base('.ghcn-empty-state')}
.ghcn-empty-state { ${surface} margin-block: ${token('section-space')}; padding: 40px 24px; text-align: center; display: flex; flex-direction: column; align-items: center; }
.ghcn-empty-state:where([data-variant="dashed"]) { border-style: dashed; background: transparent; }
.ghcn-empty-state:where([data-variant="minimal"]) { border: 0; background: transparent; padding-block: 28px; }
.ghcn-empty-state__icon { display: inline-flex; align-items: center; justify-content: center; width: 46px; height: 46px; margin-bottom: 14px; border-radius: 9999px; border: 1px solid var(--border); background: var(--secondary); color: var(--muted-foreground); }
.ghcn-empty-state__title { ${cardTitle} margin: 0 0 6px; }
.ghcn-empty-state__description { max-width: 44ch; margin: 0; color: var(--muted-foreground); font-size: ${token('text-small')}; }
.ghcn-empty-state__actions { margin-top: 18px; }
`,
  slots: { class: ['ghcn-empty-state'], titleClass: ['ghcn-empty-state__title'], descriptionClass: ['ghcn-empty-state__description'], buttonClass: ['ghcn-button'] },
  parameters: {
    variant: { description: 'Surface treatment.', options: ['default', 'dashed', 'minimal'], default: 'default' },
    heading: { description: 'Empty-state heading.', default: 'Nothing here yet' },
    description: { description: 'Helpful explanatory copy.' },
    actionText: { description: 'Optional link button label.' },
    actionHref: { description: 'Optional trusted link URL (defaults to @site.url).' }
  }
});

// 7. textarea
const textarea = uiComponent({
  name: 'textarea',
  description: 'Accessible labeled multiline textarea with optional hint, invalid, and disabled states.',
  markup: `<div class="ghcn-ui-textarea" data-variant="${choice('variant', ['default', 'filled'])}" data-size="${choice('size', sizes)}">
  <label class="ghcn-ui-textarea__label">
    <span class="ghcn-ui-textarea__label-text">{{#if label}}{{label}}{{else}}Message{{/if}}{{#if required}} (required){{/if}}</span>
    <textarea class="ghcn-ui-textarea__control"{{#if autoGrow}} data-grow{{/if}}{{#if maxLength}} maxlength="{{maxLength}}"{{/if}} rows="{{#if rows}}{{rows}}{{else}}4{{/if}}"{{#if id}} id="{{id}}"{{/if}}{{#if name}} name="{{name}}"{{/if}}{{#if placeholder}} placeholder="{{placeholder}}"{{/if}}{{#if required}} required{{/if}}{{#if disabled}} disabled{{/if}}{{#if errorText}} data-error="{{errorText}}"{{/if}}{{#if invalid}} aria-invalid="true"{{/if}}{{#if hint}}{{#if hintId}} aria-describedby="{{hintId}}"{{/if}}{{/if}}>{{value}}</textarea>
  </label>
  {{#if hint}}<p class="ghcn-ui-textarea__hint"{{#if hintId}} id="{{hintId}}"{{/if}}>{{hint}}</p>{{/if}}
</div>`,
  css: `${base('.ghcn-ui-textarea')}
.ghcn-ui-textarea { width: 100%; }
.ghcn-ui-textarea__label { display: grid; gap: 6px; font-weight: 500; font-size: ${token('text-small')}; }
.ghcn-ui-textarea__control { ${control} width: 100%; min-width: 0; border: 1px solid var(--input); background: var(--background); color: var(--foreground); font-family: inherit; resize: vertical; transition: border-color 150ms ease, background-color 150ms ease; }
.ghcn-ui-textarea:where([data-size="sm"]) .ghcn-ui-textarea__control { padding: 7px 11px; font-size: 13px; }
.ghcn-ui-textarea:where([data-size="lg"]) .ghcn-ui-textarea__control { padding: 12px 16px; font-size: 16px; }
.ghcn-ui-textarea:where([data-variant="filled"]) .ghcn-ui-textarea__control { background: var(--muted); }
.ghcn-ui-textarea__control::placeholder { color: var(--muted-foreground); }
.ghcn-ui-textarea__control[aria-invalid="true"] { border-color: var(--destructive); }
.ghcn-ui-textarea__control:disabled { opacity: .5; cursor: not-allowed; }
.ghcn-ui-textarea__hint { color: var(--muted-foreground); font-size: 13px; margin: 6px 0 0; }
@media (prefers-reduced-motion: reduce) { .ghcn-ui-textarea__control { transition: none; } }
`,
  slots: { class: ['ghcn-ui-textarea'], labelClass: ['ghcn-ui-textarea__label-text'], inputClass: ['ghcn-ui-textarea__control'], descriptionClass: ['ghcn-ui-textarea__hint'] },
  parameters: {
    variant: { description: 'Field surface style.', options: ['default', 'filled'], default: 'default' },
    size: { description: 'Field scale.', options: sizes, default: 'default' },
    label: { description: 'Visible accessible label.', default: 'Message' },
    name: { description: 'Form field name.' },
    id: { description: 'Optional unique ID.' },
    rows: { description: 'Initial visible text rows.', default: '4' },
    value: { description: 'Initial value.' },
    placeholder: { description: 'Optional placeholder.' },
    hint: { description: 'Optional help text.' },
    hintId: { description: 'Unique ID for help text.' },
    invalid: { description: 'Boolean invalid state.' },
    required: { description: 'Boolean required state.' },
    disabled: { description: 'Boolean disabled state.' }
  }
});

// 8. select
const select = uiComponent({
  name: 'select',
  description: 'Accessible labeled native select dropdown with custom chevron icon and filled variant.',
  markup: `<div class="ghcn-ui-select" data-variant="${choice('variant', ['default', 'filled'])}" data-size="${choice('size', sizes)}">
  <label class="ghcn-ui-select__label">
    <span class="ghcn-ui-select__label-text">{{#if label}}{{label}}{{else}}Topic{{/if}}{{#if required}} (required){{/if}}</span>
    <span class="ghcn-ui-select__wrap">
      <select class="ghcn-ui-select__control"{{#if id}} id="{{id}}"{{/if}}{{#if name}} name="{{name}}"{{/if}}{{#if required}} required{{/if}}{{#if disabled}} disabled{{/if}}{{#if errorText}} data-error="{{errorText}}"{{/if}}{{#if invalid}} aria-invalid="true"{{/if}}{{#if hint}}{{#if hintId}} aria-describedby="{{hintId}}"{{/if}}{{/if}}>
        {{#> @partial-block}}
          {{#if placeholder}}<option value=""{{#if required}} disabled{{/if}}{{#unless selected}} selected{{/unless}}>{{placeholder}}</option>{{/if}}
          {{#if option1}}<option value="{{#if option1Value}}{{option1Value}}{{else}}{{option1}}{{/if}}"{{#match selected "1"}} selected{{/match}}>{{option1}}</option>{{/if}}
          {{#if option2}}<option value="{{#if option2Value}}{{option2Value}}{{else}}{{option2}}{{/if}}"{{#match selected "2"}} selected{{/match}}>{{option2}}</option>{{/if}}
          {{#if option3}}<option value="{{#if option3Value}}{{option3Value}}{{else}}{{option3}}{{/if}}"{{#match selected "3"}} selected{{/match}}>{{option3}}</option>{{/if}}
        {{/@partial-block}}
      </select>
      <svg class="ghcn-ui-select__chevron" aria-hidden="true" viewBox="0 0 16 16" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="m4 6 4 4 4-4"/></svg>
    </span>
  </label>
  {{#if hint}}<p class="ghcn-ui-select__hint"{{#if hintId}} id="{{hintId}}"{{/if}}>{{hint}}</p>{{/if}}
</div>`,
  css: `${base('.ghcn-ui-select')}
.ghcn-ui-select { width: 100%; }
.ghcn-ui-select__label { display: grid; gap: 6px; font-weight: 500; font-size: ${token('text-small')}; }
.ghcn-ui-select__wrap { position: relative; display: block; }
.ghcn-ui-select__control { ${control} appearance: none; width: 100%; min-width: 0; padding-inline-end: 36px; border: 1px solid var(--input); background: var(--background); color: var(--foreground); font-family: inherit; cursor: pointer; }
.ghcn-ui-select:where([data-size="sm"]) .ghcn-ui-select__control { min-height: 34px; padding: 5px 32px 5px 11px; font-size: 13px; }
.ghcn-ui-select:where([data-size="lg"]) .ghcn-ui-select__control { min-height: 46px; padding: 10px 40px 10px 17px; font-size: 16px; }
.ghcn-ui-select:where([data-variant="filled"]) .ghcn-ui-select__control { background: var(--muted); }
.ghcn-ui-select__control[aria-invalid="true"] { border-color: var(--destructive); }
.ghcn-ui-select__control:disabled { opacity: .5; cursor: not-allowed; }
.ghcn-ui-select__chevron { position: absolute; right: 12px; top: 50%; transform: translateY(-50%); pointer-events: none; color: var(--muted-foreground); }
.ghcn-ui-select__hint { color: var(--muted-foreground); font-size: 13px; margin: 6px 0 0; }
`,
  slots: { class: ['ghcn-ui-select'], labelClass: ['ghcn-ui-select__label-text'], inputClass: ['ghcn-ui-select__control'], descriptionClass: ['ghcn-ui-select__hint'] },
  parameters: {
    variant: { description: 'Surface treatment.', options: ['default', 'filled'], default: 'default' },
    size: { description: 'Control scale.', options: sizes, default: 'default' },
    label: { description: 'Visible accessible label.', default: 'Topic' },
    name: { description: 'Form field name.' },
    placeholder: { description: 'Optional disabled placeholder option.' },
    option1: { description: 'First option (or pass <option> elements in a partial block).' },
    option2: { description: 'Second option.' },
    option3: { description: 'Third option.' },
    hint: { description: 'Optional help text.' },
    hintId: { description: 'Unique ID for help text.' },
    invalid: { description: 'Boolean invalid state.' },
    required: { description: 'Boolean required state.' },
    disabled: { description: 'Boolean disabled state.' }
  }
});

// 9. checkbox
const checkbox = uiComponent({
  name: 'checkbox',
  description: 'Accessible native checkbox with inline and card variants, optional description, and crisp tick mark.',
  markup: `<label class="ghcn-ui-checkbox" data-variant="${choice('variant', ['default', 'card'])}" data-size="${choice('size', sizes)}">
  <input class="ghcn-ui-checkbox__input" type="checkbox"{{#if id}} id="{{id}}"{{/if}}{{#if name}} name="{{name}}"{{/if}}{{#if value}} value="{{value}}"{{/if}}{{#if checked}} checked{{/if}}{{#if required}} required{{/if}}{{#if disabled}} disabled{{/if}} />
  <span class="ghcn-ui-checkbox__copy">
    <span class="ghcn-ui-checkbox__label">{{#if label}}{{label}}{{else}}Send me weekly essays{{/if}}</span>
    {{#if description}}<span class="ghcn-ui-checkbox__description">{{description}}</span>{{/if}}
  </span>
</label>`,
  css: `${base('.ghcn-ui-checkbox')}
.ghcn-ui-checkbox { display: inline-flex; align-items: flex-start; gap: 10px; cursor: pointer; font-size: ${token('text-small')}; }
.ghcn-ui-checkbox:where([data-variant="card"]) { ${surface} display: flex; width: 100%; padding: 14px 16px; transition: border-color 150ms ease, background-color 150ms ease; }
.ghcn-ui-checkbox:where([data-variant="card"]):has(:checked) { border-color: var(--primary); background: color-mix(in srgb, var(--primary) 5%, var(--card)); }
.ghcn-ui-checkbox:has(:disabled) { opacity: .55; cursor: not-allowed; }
.ghcn-ui-checkbox__input { appearance: none; width: 18px; height: 18px; flex: 0 0 18px; margin: 2px 0 0; border: 1.5px solid var(--input); border-radius: 5px; background: var(--background); display: inline-grid; place-content: center; cursor: inherit; transition: background-color 140ms ease, border-color 140ms ease; }
.ghcn-ui-checkbox:where([data-size="sm"]) .ghcn-ui-checkbox__input { width: 16px; height: 16px; flex-basis: 16px; }
.ghcn-ui-checkbox:where([data-size="lg"]) .ghcn-ui-checkbox__input { width: 21px; height: 21px; flex-basis: 21px; }
.ghcn-ui-checkbox__input::after { content: ""; width: 5px; height: 9px; border: solid var(--primary-foreground); border-width: 0 2px 2px 0; transform: rotate(45deg) scale(0); margin-top: -2px; transition: transform 120ms ease; }
.ghcn-ui-checkbox__input:checked { background: var(--primary); border-color: var(--primary); }
.ghcn-ui-checkbox__input:checked::after { transform: rotate(45deg) scale(1); }
.ghcn-ui-checkbox__copy { display: grid; gap: 2px; min-width: 0; }
.ghcn-ui-checkbox__label { font-weight: 600; color: var(--foreground); }
.ghcn-ui-checkbox__description { color: var(--muted-foreground); font-size: 13px; }
@media (prefers-reduced-motion: reduce) { .ghcn-ui-checkbox, .ghcn-ui-checkbox__input, .ghcn-ui-checkbox__input::after { transition: none; } }
`,
  slots: { class: ['ghcn-ui-checkbox'], inputClass: ['ghcn-ui-checkbox__input'], labelClass: ['ghcn-ui-checkbox__label'], descriptionClass: ['ghcn-ui-checkbox__description'] },
  parameters: {
    variant: { description: 'Inline checkbox or bordered selectable card.', options: ['default', 'card'], default: 'default' },
    size: { description: 'Checkbox scale.', options: sizes, default: 'default' },
    label: { description: 'Visible checkbox label.', default: 'Send me weekly essays' },
    description: { description: 'Optional secondary description.' },
    name: { description: 'Form field name.' },
    value: { description: 'Optional checkbox value.' },
    checked: { description: 'Boolean. Checked initially.' },
    required: { description: 'Boolean required state.' },
    disabled: { description: 'Boolean disabled state.' }
  }
});

module.exports = [callout, tabs, dialog, dropdown, separator, emptyState, textarea, select, checkbox];

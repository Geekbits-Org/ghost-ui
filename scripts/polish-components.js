const { applyStyleSlots } = require('./component-styling');
const { token, cardTitle, surface, focusWithin } = require('./component-defaults');

const choice = (key, values, fallback = 'default') => values
  .filter(value => value !== fallback)
  .reduceRight((otherwise, value) => `{{#match ${key} "${value}"}}${value}{{else}}${otherwise}{{/match}}`, fallback);

const sizes = ['sm', 'default', 'lg'];

function polishComponent({ name, type, description, markup, css, slots, parameters, scripts = [], notes }) {
  return applyStyleSlots({
    name,
    type,
    description,
    dependencies: [],
    ghost_version: '>=5.0.0',
    parameters,
    files: [
      { name: `${name}.hbs`, type: 'partial', target: `partials/components/${name}.hbs`, content: markup },
      { name: `${name}.css`, type: 'style', target: `assets/css/components/${name}.css`, content: css },
      ...scripts
    ],
    gscan: { rules_satisfied: ['GS010-PJ-VALID'], notes }
  }, slots);
}

// 1. drawer
const drawerScript = `/* ghostcn drawer: native <dialog> slide-over panel with backdrop click & focus return, CSP-safe. */
(() => {
  function init() {
    document.querySelectorAll('[data-ghcn-drawer]').forEach(root => {
      if (root.dataset.ghcnDrawerReady) return;
      const trigger = root.querySelector('[data-drawer-open]');
      const dialog = root.querySelector('dialog[data-drawer-dialog]');
      if (!trigger || !dialog) return;
      root.dataset.ghcnDrawerReady = 'true';
      trigger.addEventListener('click', () => {
        if (typeof dialog.showModal === 'function') dialog.showModal();
        else dialog.setAttribute('open', '');
      });
      dialog.querySelectorAll('[data-drawer-close]').forEach(btn => {
        btn.addEventListener('click', () => dialog.close());
      });
      dialog.addEventListener('click', event => {
        if (event.target === dialog) dialog.close();
      });
      dialog.addEventListener('close', () => trigger.focus());
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init, { once: true });
  else init();
})();`;

const drawer = polishComponent({
  name: 'drawer',
  type: 'components:ui',
  description: 'Accessible slide-over side panel built on native HTML <dialog> with left/right placement and backdrop blur.',
  markup: `<div class="ghcn-drawer" data-ghcn-drawer data-side="${choice('side', ['right', 'left'], 'right')}" data-variant="${choice('variant', ['default', 'outline', 'ghost'])}">
  <button type="button" class="ghcn-drawer__trigger" data-drawer-open>{{#if triggerText}}{{triggerText}}{{else}}Open drawer{{/if}}</button>
  <dialog class="ghcn-drawer__dialog" data-drawer-dialog aria-label="{{#if heading}}{{heading}}{{else}}Panel{{/if}}">
    <div class="ghcn-drawer__panel">
      <header class="ghcn-drawer__header">
        <div class="ghcn-drawer__heading">
          <h3 class="ghcn-drawer__title">{{#if heading}}{{heading}}{{else}}Publication menu{{/if}}</h3>
          {{#if description}}<p class="ghcn-drawer__desc">{{description}}</p>{{/if}}
        </div>
        <button type="button" class="ghcn-drawer__close" data-drawer-close aria-label="Close drawer">
          <svg aria-hidden="true" viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M4 4l8 8M12 4l-8 8"/></svg>
        </button>
      </header>
      <div class="ghcn-drawer__body">
        {{#> @partial-block}}{{#if body}}<p>{{body}}</p>{{else}}<p>Place navigation links, topic filters, or reading preferences inside this accessible slide-over drawer.</p>{{/if}}{{/@partial-block}}
      </div>
      {{#if actionText}}
      <footer class="ghcn-drawer__footer">
        <a class="ghcn-drawer__action" href="{{#if actionHref}}{{actionHref}}{{else}}#/portal/signup{{/if}}"{{#if dataPortal}} data-portal="{{dataPortal}}"{{/if}}>{{actionText}}</a>
      </footer>
      {{/if}}
    </div>
  </dialog>
</div>`,
  css: `.ghcn-drawer { box-sizing: border-box; display: inline-flex; font-family: inherit; }
.ghcn-drawer *, .ghcn-drawer *::before, .ghcn-drawer *::after { box-sizing: border-box; }
.ghcn-drawer__trigger { display: inline-flex; align-items: center; justify-content: center; gap: 8px; min-height: 40px; padding: 0 16px; border: 1px solid transparent; border-radius: ${token('control-radius')}; background: var(--primary); color: var(--primary-foreground); font: inherit; font-size: 14px; font-weight: 600; cursor: pointer; transition: opacity 150ms ease, background-color 150ms ease; }
.ghcn-drawer__trigger:hover { opacity: .9; }
.ghcn-drawer:where([data-variant="outline"]) .ghcn-drawer__trigger { background: var(--card, var(--background)); color: var(--foreground); border-color: var(--border); }
.ghcn-drawer:where([data-variant="outline"]) .ghcn-drawer__trigger:hover { opacity: 1; background: var(--secondary); }
.ghcn-drawer:where([data-variant="ghost"]) .ghcn-drawer__trigger { background: transparent; color: var(--foreground); }
.ghcn-drawer:where([data-variant="ghost"]) .ghcn-drawer__trigger:hover { opacity: 1; background: var(--secondary); }
.ghcn-drawer__dialog { margin: 0 0 0 auto; padding: 0; border: 0; width: min(100vw, 400px); max-width: 100vw; height: 100vh; max-height: 100vh; background: transparent; color: var(--foreground); overflow: visible; }
.ghcn-drawer:where([data-side="left"]) .ghcn-drawer__dialog { margin: 0 auto 0 0; }
.ghcn-drawer__dialog::backdrop { background: rgba(0, 0, 0, .48); backdrop-filter: blur(4px); }
.ghcn-drawer__panel { height: 100%; display: flex; flex-direction: column; background: var(--card, var(--background)); border-left: 1px solid var(--border); box-shadow: -16px 0 40px rgba(0, 0, 0, .18); }
.ghcn-drawer:where([data-side="left"]) .ghcn-drawer__panel { border-left: 0; border-right: 1px solid var(--border); box-shadow: 16px 0 40px rgba(0, 0, 0, .18); }
.ghcn-drawer__header { display: flex; align-items: flex-start; justify-content: space-between; gap: 16px; padding: 20px 22px; border-bottom: 1px solid var(--border); }
.ghcn-drawer__heading { display: grid; gap: 4px; }
.ghcn-drawer__title { ${cardTitle} margin: 0; }
.ghcn-drawer__desc { margin: 0; font-size: 13.5px; color: var(--muted-foreground); }
.ghcn-drawer__close { flex: 0 0 auto; display: inline-flex; align-items: center; justify-content: center; width: 32px; height: 32px; border: 1px solid var(--border); border-radius: 9999px; background: transparent; color: var(--muted-foreground); cursor: pointer; transition: background-color 150ms ease, color 150ms ease; }
.ghcn-drawer__close:hover { background: var(--secondary); color: var(--foreground); }
.ghcn-drawer__body { flex: 1 1 auto; overflow-y: auto; padding: 22px; font-size: 14.5px; line-height: 1.65; color: var(--muted-foreground); }
.ghcn-drawer__body p:first-child { margin-top: 0; }
.ghcn-drawer__footer { padding: 16px 22px; border-top: 1px solid var(--border); }
.ghcn-drawer__action { display: inline-flex; align-items: center; justify-content: center; width: 100%; min-height: 40px; padding: 0 18px; border-radius: ${token('control-radius')}; background: var(--primary); color: var(--primary-foreground); font-size: 14px; font-weight: 600; text-decoration: none; }
.ghcn-drawer__action:hover { opacity: .9; }
${focusWithin('.ghcn-drawer')}`,
  slots: {
    class: ['ghcn-drawer'],
    triggerClass: ['ghcn-drawer__trigger'],
    panelClass: ['ghcn-drawer__panel'],
    titleClass: ['ghcn-drawer__title']
  },
  parameters: {
    side: { description: 'Edge to slide from: right or left.', options: ['right', 'left'], default: 'right' },
    variant: { description: 'Trigger button style: default, outline, or ghost.', options: ['default', 'outline', 'ghost'], default: 'default' },
    triggerText: { description: 'Button label that opens the drawer.', default: 'Open drawer' },
    heading: { description: 'Drawer title.', default: 'Publication menu' },
    description: { description: 'Optional subtitle under the title.' },
    body: { description: 'Escaped text body when not invoked as a partial block.' },
    actionText: { description: 'Optional footer CTA label.' },
    actionHref: { description: 'Optional footer CTA URL.' },
    dataPortal: { description: 'Optional Ghost Portal route.' }
  },
  scripts: [{ name: 'drawer.js', type: 'js', target: 'assets/js/components/drawer.js', content: drawerScript }],
  notes: 'Uses native <dialog> showModal() with Escape and backdrop dismissal.'
});

// 2. cookie-banner
const cookieScript = require('./component-defaults').behavior('cookie-banner');

const cookieBanner = polishComponent({
  name: 'cookie-banner',
  type: 'components:layout',
  description: 'Quiet GDPR-friendly cookie consent banner with localStorage persistence and a ghcn:consent custom event.',
  markup: `<aside class="ghcn-cookie" data-ghcn-cookie data-variant="${choice('variant', ['default', 'bar'])}" data-always-visible="{{#if alwaysVisible}}true{{else}}false{{/if}}" role="region" aria-label="{{t "Cookie preferences"}}">
  <div class="ghcn-cookie__copy">
    <p class="ghcn-cookie__text">
      {{#if text}}{{text}}{{else}}We use privacy-friendly cookies to keep membership sign-in working and measure readership.{{/if}}
      {{#if policyHref}} <a class="ghcn-cookie__link" href="{{policyHref}}">{{#if policyLabel}}{{policyLabel}}{{else}}Privacy policy{{/if}}</a>{{/if}}
    </p>
    <p class="ghcn-cookie__status" data-cookie-status role="status" aria-live="polite"></p>
  </div>
  <div class="ghcn-cookie__actions">
    <button type="button" class="ghcn-cookie__btn ghcn-cookie__btn--outline" data-cookie-choice="declined">{{#if declineLabel}}{{declineLabel}}{{else}}{{t "Essential only"}}{{/if}}</button>
    <button type="button" class="ghcn-cookie__btn ghcn-cookie__btn--primary" data-cookie-choice="accepted">{{#if acceptLabel}}{{acceptLabel}}{{else}}{{t "Accept all"}}{{/if}}</button>
  </div>
</aside>`,
  css: `.ghcn-cookie { ${surface} position: fixed; left: 20px; bottom: 20px; z-index: 50; width: min(calc(100vw - 32px), 440px); padding: 18px 20px; display: grid; gap: 14px; font-family: inherit; box-shadow: 0 14px 36px rgba(0, 0, 0, .14), 0 2px 6px rgba(0, 0, 0, .06); }
.ghcn-cookie *, .ghcn-cookie *::before, .ghcn-cookie *::after { box-sizing: border-box; }
.ghcn-cookie[hidden] { display: none; }
.ghcn-cookie[data-always-visible="true"] { position: relative; left: auto; right: auto; bottom: auto; z-index: auto; width: 100%; max-width: 520px; }
.ghcn-cookie:where([data-variant="bar"]) { left: 16px; right: 16px; bottom: 16px; width: auto; max-width: 1080px; margin-inline: auto; display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 14px 24px; }
.ghcn-cookie:where([data-variant="bar"][data-always-visible="true"]) { left: auto; right: auto; bottom: auto; width: 100%; }
.ghcn-cookie__copy { display: grid; gap: 4px; flex: 1 1 280px; }
.ghcn-cookie__text { margin: 0; font-size: 13.5px; line-height: 1.55; color: var(--muted-foreground); }
.ghcn-cookie__link { color: var(--foreground); font-weight: 600; text-decoration: underline; text-underline-offset: 2px; }
.ghcn-cookie__status { margin: 0; font-size: 12px; font-weight: 600; color: var(--ghcn-link, var(--primary)); }
.ghcn-cookie__status:empty { display: none; }
.ghcn-cookie__actions { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; flex-shrink: 0; }
.ghcn-cookie__btn { display: inline-flex; align-items: center; justify-content: center; min-height: 36px; padding: 0 14px; border: 1px solid transparent; border-radius: ${token('control-radius')}; font: inherit; font-size: 13px; font-weight: 600; cursor: pointer; transition: opacity 150ms ease, background-color 150ms ease; }
.ghcn-cookie__btn--primary { background: var(--primary); color: var(--primary-foreground); }
.ghcn-cookie__btn--primary:hover { opacity: .9; }
.ghcn-cookie__btn--outline { background: transparent; color: var(--foreground); border-color: var(--border); }
.ghcn-cookie__btn--outline:hover { background: var(--secondary); }
${focusWithin('.ghcn-cookie')}`,
  slots: {
    class: ['ghcn-cookie'],
    buttonClass: ['ghcn-cookie__btn']
  },
  parameters: {
    variant: { description: 'Layout: default (floating card) or bar (bottom banner).', options: ['default', 'bar'], default: 'default' },
    text: { description: 'Consent explanation copy.' },
    policyLabel: { description: 'Optional privacy link label.', default: 'Privacy policy' },
    policyHref: { description: 'Optional privacy policy URL.' },
    acceptLabel: { description: 'Accept button text.', default: 'Accept all' },
    declineLabel: { description: 'Decline button text.', default: 'Essential only' },
    alwaysVisible: { description: 'Boolean. Keep visible inline for previews.' }
  },
  scripts: [{ name: 'cookie-banner.js', type: 'js', target: 'assets/js/components/cookie-banner.js', content: cookieScript }],
  notes: 'Dispatches window CustomEvent("ghcn:consent", { detail: { accepted } }) and persists in localStorage.'
});

// 3. copy-field
const copyFieldScript = `/* ghostcn copy-field: one-click clipboard copy with accessible status confirmation, CSP-safe. */
(() => {
  function init() {
    document.querySelectorAll('[data-ghcn-copy-field]').forEach(root => {
      if (root.dataset.ghcnCopyFieldReady) return;
      const input = root.querySelector('[data-copy-input]');
      const btn = root.querySelector('[data-copy-btn]');
      const label = root.querySelector('[data-copy-label]');
      if (!input || !btn) return;
      root.dataset.ghcnCopyFieldReady = 'true';
      const defaultText = label ? label.textContent : 'Copy';
      const uid = 'ghcn-copy-' + [...document.querySelectorAll('[data-ghcn-copy-field]')].indexOf(root);
      input.id = uid;
      root.querySelector('label')?.setAttribute('for',uid);
      const hint = root.querySelector('.ghcn-copy-field__hint');
      if (hint) { hint.id = uid + '-hint'; input.setAttribute('aria-describedby', hint.id); }
      const status = document.createElement('span');
      status.setAttribute('role','status');
      root.append(status);
      let timer;

      btn.addEventListener('click', async () => {
        try {
          clearTimeout(timer);
          await navigator.clipboard.writeText(input.value);
          status.className = 'ghcn-sr-only';
          status.textContent = 'Copied to clipboard.';
          btn.dataset.copied = 'true';
          if (label) label.textContent = 'Copied';
          timer = setTimeout(() => {
            status.textContent = ""; delete btn.dataset.copied; if (label) label.textContent = defaultText; }, 1800);
        } catch {
          delete btn.dataset.copied;
          if (label) label.textContent = defaultText;
          input.select();
          status.className = 'ghcn-copy-field__hint';
          status.textContent = 'Text selected. Use your device’s Copy command.';
        }
      });
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init, { once: true });
  else init();
})();`;

const copyField = polishComponent({
  name: 'copy-field',
  type: 'components:ui',
  description: 'Read-only copyable field with one-click clipboard button for RSS URLs, private podcast feeds, or share links.',
  markup: `<div class="ghcn-copy-field" data-ghcn-copy-field data-variant="${choice('variant', ['default', 'filled'])}" data-size="${choice('size', sizes)}">
  {{#if label}}<label class="ghcn-copy-field__label">{{label}}</label>{{/if}}
  <div class="ghcn-copy-field__row">
    <input class="ghcn-copy-field__input" data-copy-input type="text" readonly value="{{#if value}}{{value}}{{else}}https://example.com/rss/{{/if}}" aria-label="{{#if label}}{{label}}{{else}}Copyable value{{/if}}" />
    <button type="button" class="ghcn-copy-field__btn" data-copy-btn>
      <svg class="ghcn-copy-field__icon-copy" aria-hidden="true" viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="5" width="8.5" height="8.5" rx="1.5"/><path d="M11 5V3.5A1.5 1.5 0 0 0 9.5 2h-6A1.5 1.5 0 0 0 2 3.5v6A1.5 1.5 0 0 0 3.5 11H5"/></svg>
      <svg class="ghcn-copy-field__icon-check" aria-hidden="true" viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 8.5 6.5 12 13 4"/></svg>
      <span data-copy-label>{{#if buttonText}}{{buttonText}}{{else}}Copy{{/if}}</span>
    </button>
  </div>
  {{#if hint}}<p class="ghcn-copy-field__hint">{{hint}}</p>{{/if}}
</div>`,
  css: `.ghcn-copy-field { box-sizing: border-box; display: grid; gap: 6px; width: 100%; max-width: 480px; font-family: inherit; }
.ghcn-copy-field *, .ghcn-copy-field *::before, .ghcn-copy-field *::after { box-sizing: border-box; }
.ghcn-copy-field__label { font-size: 13px; font-weight: 600; color: var(--foreground); }
.ghcn-copy-field__row { display: flex; align-items: stretch; gap: 6px; padding: 4px; border: 1px solid var(--input, var(--border)); border-radius: calc(${token('control-radius')} + 2px); background: var(--card, var(--background)); }
.ghcn-copy-field:where([data-variant="filled"]) .ghcn-copy-field__row { background: var(--secondary); border-color: transparent; }
.ghcn-copy-field__input { flex: 1 1 auto; min-width: 0; min-height: 34px; padding: 0 10px; border: 0; background: transparent; color: var(--foreground); font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace; font-size: 13px; outline: none; }
.ghcn-copy-field__btn { flex: 0 0 auto; display: inline-flex; align-items: center; gap: 6px; min-height: 34px; padding: 0 12px; border: 1px solid var(--border); border-radius: ${token('control-radius')}; background: var(--background); color: var(--foreground); font: inherit; font-size: 12.5px; font-weight: 600; cursor: pointer; transition: background-color 150ms ease, border-color 150ms ease, color 150ms ease; }
.ghcn-copy-field__btn:hover { background: var(--secondary); }
.ghcn-copy-field__icon-check { display: none; }
.ghcn-copy-field__btn[data-copied="true"] { border-color: var(--primary); color: var(--ghcn-link, var(--primary)); }
.ghcn-copy-field__btn[data-copied="true"] .ghcn-copy-field__icon-copy { display: none; }
.ghcn-copy-field__btn[data-copied="true"] .ghcn-copy-field__icon-check { display: inline-block; }
.ghcn-copy-field:where([data-size="sm"]) .ghcn-copy-field__input, .ghcn-copy-field:where([data-size="sm"]) .ghcn-copy-field__btn { min-height: 28px; font-size: 12px; }
.ghcn-copy-field:where([data-size="lg"]) .ghcn-copy-field__input, .ghcn-copy-field:where([data-size="lg"]) .ghcn-copy-field__btn { min-height: 42px; font-size: 14px; }
.ghcn-copy-field__hint { margin: 0; font-size: 12.5px; color: var(--muted-foreground); }
${focusWithin('.ghcn-copy-field')}`,
  slots: {
    class: ['ghcn-copy-field'],
    inputClass: ['ghcn-copy-field__input'],
    buttonClass: ['ghcn-copy-field__btn']
  },
  parameters: {
    variant: { description: 'Surface style: default or filled.', options: ['default', 'filled'], default: 'default' },
    size: { description: 'Control scale: sm, default, or lg.', options: sizes, default: 'default' },
    label: { description: 'Optional field label.' },
    value: { description: 'Read-only text to copy.', default: 'https://example.com/rss/' },
    buttonText: { description: 'Copy button label.', default: 'Copy' },
    hint: { description: 'Optional helper text below the field.' }
  },
  scripts: [{ name: 'copy-field.js', type: 'js', target: 'assets/js/components/copy-field.js', content: copyFieldScript }],
  notes: 'Uses navigator.clipboard with graceful select() fallback.'
});

// 4. toast
const toastScript = require('./component-defaults').behavior('toast');

const toast = polishComponent({
  name: 'toast',
  type: 'components:ui',
  description: 'Accessible aria-live toast notification component exposing window.ghcnToast(message, variant) for site feedback.',
  markup: `<div class="ghcn-toast-region" data-ghcn-toast-region data-inline="{{#if inline}}true{{else}}false{{/if}}" aria-live="polite" aria-atomic="false">
  {{#if message}}<div class="ghcn-toast" data-variant="${choice('variant', ['default', 'success', 'warning', 'error'])}" role="status">
    <span class="ghcn-toast__dot" aria-hidden="true"></span>
    <span class="ghcn-toast__text">{{message}}</span>
    <button type="button" class="ghcn-toast__close" data-toast-dismiss aria-label="Dismiss notification">×</button>
  </div>{{/if}}
</div>`,
  css: `.ghcn-toast-region { box-sizing: border-box; position: fixed; right: 20px; bottom: 20px; z-index: 60; display: grid; gap: 10px; width: min(calc(100vw - 32px), 360px); font-family: inherit; pointer-events: none; }
.ghcn-toast-region *, .ghcn-toast-region *::before, .ghcn-toast-region *::after { box-sizing: border-box; }
.ghcn-toast-region[data-inline="true"] { position: relative; right: auto; bottom: auto; z-index: auto; width: min(100%, 380px); }
.ghcn-toast { ${surface} pointer-events: auto; display: flex; align-items: center; gap: 10px; padding: 12px 14px; font-size: 13.5px; font-weight: 500; line-height: 1.4; box-shadow: 0 12px 30px rgba(0, 0, 0, .14), 0 2px 6px rgba(0, 0, 0, .06); }
.ghcn-toast__dot { flex: 0 0 8px; width: 8px; height: 8px; border-radius: 9999px; background: var(--foreground); }
.ghcn-toast:where([data-variant="success"]) .ghcn-toast__dot { background: var(--success, #15803d); }
.ghcn-toast:where([data-variant="warning"]) .ghcn-toast__dot { background: #d97706; }
.ghcn-toast:where([data-variant="error"]) .ghcn-toast__dot { background: var(--destructive, #dc2626); }
.ghcn-toast__text { flex: 1 1 auto; min-width: 0; color: var(--foreground); }
.ghcn-toast__close { flex: 0 0 auto; display: inline-flex; align-items: center; justify-content: center; width: 24px; height: 24px; border: 0; border-radius: 9999px; background: transparent; color: var(--muted-foreground); font-size: 18px; line-height: 1; cursor: pointer; transition: background-color 150ms ease, color 150ms ease; }
.ghcn-toast__close:hover { background: var(--secondary); color: var(--foreground); }
${focusWithin('.ghcn-toast-region')}`,
  slots: {
    class: ['ghcn-toast-region'],
    toastClass: ['ghcn-toast']
  },
  parameters: {
    variant: { description: 'Tone: default, success, warning, or error.', options: ['default', 'success', 'warning', 'error'], default: 'default' },
    message: { description: 'Optional initial notification. Omit for an empty live region.' },
    inline: { description: 'Boolean. Render inline instead of fixed bottom-right (ideal for previews).' }
  },
  scripts: [{ name: 'toast.js', type: 'js', target: 'assets/js/components/toast.js', content: toastScript }],
  notes: 'CSP-safe aria-live region with window.ghcnToast(message, variant) helper.'
});

module.exports = [drawer, cookieBanner, copyField, toast];

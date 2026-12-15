const { applyStyleSlots } = require('./component-styling');
const { token, section, wideSection, sectionTitle, surface, focusWithin } = require('./component-defaults');

const choice = (key, values, fallback = 'default') => values
  .filter(value => value !== fallback)
  .reduceRight((otherwise, value) => `{{#match ${key} "${value}"}}${value}{{else}}${otherwise}{{/match}}`, fallback);

const sizes = ['sm', 'default', 'lg'];

function growthComponent({ name, type, description, markup, css, slots, parameters, scripts = [], gscanRules = ['GS010-PJ-VALID'], notes }) {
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
    gscan: { rules_satisfied: gscanRules, notes }
  }, slots);
}

// 1. subscribe-bar
const subscribeBar = growthComponent({
  name: 'subscribe-bar',
  type: 'components:members',
  description: 'Compact single-row native Ghost members subscribe bar for headers, footers, and hero sections.',
  markup: `{{#if @site.members_enabled}}
{{#unless @site.members_invite_only}}
{{#if @site.allow_self_signup}}
{{#unless @member}}
<div class="ghcn-subscribe-bar" data-variant="${choice('variant', ['default', 'outline', 'filled'])}" data-size="${choice('size', sizes)}">
  {{#if @site.portal_signup_checkbox_required}}
  <a class="ghcn-subscribe-bar__button" href="#/portal/signup" data-portal="signup">{{#if buttonText}}{{buttonText}}{{else}}Subscribe{{/if}}</a>
  {{else}}
  <form class="ghcn-subscribe-bar__form" data-members-form="subscribe">
    <div class="ghcn-subscribe-bar__row">
      <input
        class="ghcn-subscribe-bar__input"
        data-members-email
        type="email"
        autocomplete="email"
        required
        aria-label="{{#if ariaLabel}}{{ariaLabel}}{{else}}Email address{{/if}}"
        placeholder="{{#if placeholder}}{{placeholder}}{{else}}you@example.com{{/if}}"
      />
      <button class="ghcn-subscribe-bar__button" type="submit">{{#if buttonText}}{{buttonText}}{{else}}Subscribe{{/if}}</button>
    </div>
    <p class="ghcn-subscribe-bar__status ghcn-subscribe-bar__status--success" role="status" data-members-success>
      <svg aria-hidden="true" viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 8.5 6.5 12 13 4"/></svg>
      <span>Check your inbox to confirm your subscription.</span>
    </p>
    <p class="ghcn-subscribe-bar__status ghcn-subscribe-bar__status--error" role="alert" data-members-error>
      <svg aria-hidden="true" viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 4l8 8M12 4l-8 8"/></svg>
      <span>Please enter a valid email address.</span>
    </p>
  </form>
  {{/if}}
</div>
{{/unless}}
{{/if}}
{{/unless}}
{{/if}}`,
  css: `.ghcn-subscribe-bar { box-sizing: border-box; width: 100%; max-width: 460px; font-family: inherit; font-size: ${token('text-small')}; color: var(--foreground); }
.ghcn-subscribe-bar *, .ghcn-subscribe-bar *::before, .ghcn-subscribe-bar *::after { box-sizing: border-box; }
.ghcn-subscribe-bar__form { display: grid; gap: 6px; margin: 0; }
.ghcn-subscribe-bar__row { display: flex; align-items: stretch; gap: 6px; padding: 4px; border: 1px solid var(--input, var(--border)); border-radius: calc(${token('control-radius')} + 3px); background: var(--card, var(--background)); box-shadow: 0 1px 2px rgba(0, 0, 0, .04); transition: border-color 150ms ease, box-shadow 150ms ease; }
.ghcn-subscribe-bar__row:focus-within { border-color: var(--ring, var(--primary)); box-shadow: 0 0 0 3px color-mix(in srgb, var(--ring, var(--primary)) 16%, transparent); }
.ghcn-subscribe-bar:where([data-variant="outline"]) .ghcn-subscribe-bar__row { background: transparent; box-shadow: none; }
.ghcn-subscribe-bar:where([data-variant="filled"]) .ghcn-subscribe-bar__row { background: var(--secondary); border-color: transparent; box-shadow: none; }
.ghcn-subscribe-bar:where([data-variant="filled"]) .ghcn-subscribe-bar__row:focus-within { background: var(--background); border-color: var(--ring, var(--primary)); }
.ghcn-subscribe-bar__input { flex: 1 1 auto; min-width: 0; min-height: 36px; padding: 0 12px; border: 0; border-radius: ${token('control-radius')}; background: transparent; color: var(--foreground); font: inherit; font-size: 14px; line-height: 1.25; outline: none; }
.ghcn-subscribe-bar__input::placeholder { color: var(--muted-foreground); }
.ghcn-subscribe-bar__button { flex: 0 0 auto; display: inline-flex; align-items: center; justify-content: center; min-height: 36px; padding: 0 16px; border: 1px solid transparent; border-radius: ${token('control-radius')}; background: var(--primary); color: var(--primary-foreground); font: inherit; font-size: 13px; font-weight: 600; line-height: 1; text-decoration: none; white-space: nowrap; cursor: pointer; transition: opacity 150ms ease; }
.ghcn-subscribe-bar__button:hover { opacity: .9; }
.ghcn-subscribe-bar:where([data-size="sm"]) .ghcn-subscribe-bar__row { padding: 3px; }
.ghcn-subscribe-bar:where([data-size="sm"]) .ghcn-subscribe-bar__input { min-height: 30px; padding: 0 10px; font-size: 13px; }
.ghcn-subscribe-bar:where([data-size="sm"]) .ghcn-subscribe-bar__button { min-height: 30px; padding: 0 12px; font-size: 12px; }
.ghcn-subscribe-bar:where([data-size="lg"]) .ghcn-subscribe-bar__row { padding: 5px; }
.ghcn-subscribe-bar:where([data-size="lg"]) .ghcn-subscribe-bar__input { min-height: 44px; padding: 0 14px; font-size: 15px; }
.ghcn-subscribe-bar:where([data-size="lg"]) .ghcn-subscribe-bar__button { min-height: 44px; padding: 0 20px; font-size: 14px; }
.ghcn-subscribe-bar__form.loading .ghcn-subscribe-bar__button { opacity: .65; pointer-events: none; }
.ghcn-subscribe-bar__status { display: none; align-items: center; gap: 6px; margin: 2px 0 0 4px; font-size: 12px; font-weight: 500; line-height: 1.4; }
.ghcn-subscribe-bar__form.success .ghcn-subscribe-bar__status--success,
.ghcn-subscribe-bar__form.error .ghcn-subscribe-bar__status--error { display: inline-flex; }
.ghcn-subscribe-bar__status--success { color: var(--success, #15803d); }
.ghcn-subscribe-bar__status--error { color: var(--destructive, #dc2626); }
@media (max-width: 420px) { .ghcn-subscribe-bar__row { flex-direction: column; padding: 6px; } .ghcn-subscribe-bar__button { width: 100%; } }
${focusWithin('.ghcn-subscribe-bar__button')}`,
  slots: {
    class: ['ghcn-subscribe-bar'],
    inputClass: ['ghcn-subscribe-bar__input'],
    buttonClass: ['ghcn-subscribe-bar__button']
  },
  parameters: {
    variant: { description: 'Surface style: default, outline, or filled.', default: 'default' },
    size: { description: 'Control height: sm, default, or lg.', default: 'default' },
    placeholder: { description: 'Email input placeholder text.', default: 'you@example.com' },
    buttonText: { description: 'Submit button text.', default: 'Subscribe' },
    ariaLabel: { description: 'Accessible label for the email input.', default: 'Email address' }
  },
  gscanRules: ['GS010-PJ-VALID', 'GS050-MEMBERS-FORM'],
  notes: 'Uses Ghost native data-members-form and respects portal_signup_checkbox_required.'
});

// 2. search-trigger
const searchTriggerScript = `/* ghostcn search trigger: opens Ghost native search on Cmd/Ctrl+K or / outside form inputs. */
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
      if (event.defaultPrevented || event.isComposing || event.repeat || isEditable(event.target) || document.querySelector('dialog[open]')) return;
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
})();`;

const searchTrigger = growthComponent({
  name: 'search-trigger',
  type: 'components:layout',
  description: 'Keyboard-hinted search trigger wired directly to Ghost native Sodo Search (data-ghost-search).',
  markup: `<button
  type="button"
  class="ghcn-search-trigger"
  data-ghcn-search-trigger
  data-ghost-search
  data-variant="${choice('variant', ['default', 'button', 'icon'])}"
  data-size="${choice('size', sizes)}"
  aria-label="{{#if ariaLabel}}{{ariaLabel}}{{else}}{{#if label}}{{label}}{{else}}Search posts{{/if}}{{/if}}"
>
  <svg class="ghcn-search-trigger__icon" aria-hidden="true" viewBox="0 0 20 20" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="9" r="5.75"/><path d="m13.5 13.5 4 4"/></svg>
  <span class="ghcn-search-trigger__label">{{#if label}}{{label}}{{else}}Search posts...{{/if}}</span>
  {{#unless hideShortcut}}
  <kbd class="ghcn-search-trigger__kbd">{{#if shortcut}}{{shortcut}}{{else}}⌘K{{/if}}</kbd>
  {{/unless}}
</button>`,
  css: `.ghcn-search-trigger { box-sizing: border-box; display: inline-flex; align-items: center; gap: 10px; min-height: 38px; min-width: 220px; padding: 0 10px 0 12px; border: 1px solid var(--input, var(--border)); border-radius: ${token('control-radius')}; background: var(--card, var(--background)); color: var(--muted-foreground); font-family: inherit; font-size: 13.5px; font-weight: 500; line-height: 1; cursor: pointer; box-shadow: 0 1px 2px rgba(0, 0, 0, .03); transition: border-color 150ms ease, background-color 150ms ease, color 150ms ease; }
.ghcn-search-trigger *, .ghcn-search-trigger *::before, .ghcn-search-trigger *::after { box-sizing: border-box; }
.ghcn-search-trigger:hover { border-color: color-mix(in srgb, var(--foreground) 24%, var(--border)); color: var(--foreground); background: var(--secondary); }
.ghcn-search-trigger__icon { flex: 0 0 auto; color: currentColor; }
.ghcn-search-trigger__label { flex: 1 1 auto; text-align: left; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.ghcn-search-trigger__kbd { flex: 0 0 auto; display: inline-flex; align-items: center; justify-content: center; min-height: 22px; padding: 0 6px; border: 1px solid var(--border); border-radius: 5px; background: var(--secondary); color: var(--muted-foreground); font-family: inherit; font-size: 11px; font-weight: 600; letter-spacing: .02em; line-height: 1; }
.ghcn-search-trigger:where([data-variant="button"]) { min-width: auto; gap: 10px; padding: 0 8px 0 12px; background: var(--secondary); border-color: var(--border); color: var(--secondary-foreground); box-shadow: none; }
.ghcn-search-trigger:where([data-variant="button"]):hover { background: color-mix(in srgb, var(--foreground) 8%, var(--secondary)); }
.ghcn-search-trigger:where([data-variant="icon"]) { min-width: 38px; width: 38px; padding: 0; justify-content: center; gap: 0; background: transparent; box-shadow: none; }
.ghcn-search-trigger:where([data-variant="icon"]) .ghcn-search-trigger__label,
.ghcn-search-trigger:where([data-variant="icon"]) .ghcn-search-trigger__kbd { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0, 0, 0, 0); white-space: nowrap; border: 0; }
.ghcn-search-trigger:where([data-size="sm"]) { min-height: 32px; font-size: 12.5px; }
.ghcn-search-trigger:where([data-size="sm"][data-variant="default"]) { min-width: 184px; padding: 0 8px 0 10px; }
.ghcn-search-trigger:where([data-size="sm"][data-variant="icon"]) { min-width: 32px; width: 32px; }
.ghcn-search-trigger:where([data-size="lg"]) { min-height: 44px; font-size: 14.5px; }
.ghcn-search-trigger:where([data-size="lg"][data-variant="default"]) { min-width: 268px; padding: 0 12px 0 14px; }
.ghcn-search-trigger:where([data-size="lg"][data-variant="icon"]) { min-width: 44px; width: 44px; }
${focusWithin('.ghcn-search-trigger')}`,
  slots: {
    class: ['ghcn-search-trigger'],
    labelClass: ['ghcn-search-trigger__label'],
    kbdClass: ['ghcn-search-trigger__kbd']
  },
  parameters: {
    variant: { description: 'Style: default (search bar), button, or icon.', default: 'default' },
    size: { description: 'Control height: sm, default, or lg.', default: 'default' },
    label: { description: 'Visible placeholder or button label.', default: 'Search posts...' },
    shortcut: { description: 'Keyboard shortcut badge text.', default: '⌘K' },
    hideShortcut: { description: 'Hide the keyboard shortcut badge when true.' },
    ariaLabel: { description: 'Accessible button label override.' }
  },
  scripts: [{ name: 'search-trigger.js', type: 'js', target: 'assets/js/components/search-trigger.js', content: searchTriggerScript }],
  notes: 'Uses Ghost native data-ghost-search with optional Cmd/Ctrl+K and / keyboard shortcut.'
});

// 3. tier-comparison
const checkSvg = '<svg class="ghcn-tier-compare__check" aria-hidden="true" viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 8.5 6.5 12 13 4"/></svg>';

const tierRow = `        <tr class="ghcn-tier-compare__row{{#match type "paid"}} is-paid{{/match}}">
          <th scope="row" class="ghcn-tier-compare__plan">
            <div class="ghcn-tier-compare__plan-head">
              <span class="ghcn-tier-compare__name">{{name}}</span>
              <span class="ghcn-tier-compare__badge">{{#match type "free"}}Free{{else}}Paid{{/match}}</span>
            </div>
            {{#if description}}<p class="ghcn-tier-compare__plan-desc">{{description}}</p>{{/if}}
          </th>
          <td class="ghcn-tier-compare__price" data-label="Monthly">
            {{#match type "free"}}
              <span class="ghcn-tier-compare__amount">Free</span>
            {{else}}
              {{#if monthly_price}}
                <span class="ghcn-tier-compare__amount">{{price monthly_price currency=currency}}</span><span class="ghcn-tier-compare__period">/mo</span>
              {{else}}—{{/if}}
            {{/match}}
          </td>
          <td class="ghcn-tier-compare__price" data-label="Yearly">
            {{#match type "free"}}
              <span class="ghcn-tier-compare__amount">Free</span>
            {{else}}
              {{#if yearly_price}}
                <span class="ghcn-tier-compare__amount">{{price yearly_price currency=currency}}</span><span class="ghcn-tier-compare__period">/yr</span>
              {{else}}—{{/if}}
            {{/match}}
          </td>
          <td class="ghcn-tier-compare__benefits" data-label="Included">
            {{#if benefits}}
            <ul class="ghcn-tier-compare__list">
              {{#foreach benefits}}
              <li>${checkSvg}<span>{{this}}</span></li>
              {{/foreach}}
            </ul>
            {{else}}—{{/if}}
          </td>
          <td class="ghcn-tier-compare__action">
            {{#match type "free"}}
              {{#if @member}}
                <a class="ghcn-tier-compare__cta ghcn-tier-compare__cta--secondary" href="#/portal/account" data-portal="account">Manage</a>
              {{else}}
                <a class="ghcn-tier-compare__cta ghcn-tier-compare__cta--secondary" href="#/portal/signup/free" data-portal="signup/free">Join free</a>
              {{/if}}
            {{else}}
              {{#if @member}}
                <a class="ghcn-tier-compare__cta" href="#/portal/account/plans" data-portal="account/plans">{{#if @member.paid}}Manage plan{{else}}Upgrade membership{{/if}}</a>
              {{else}}
                {{#if monthly_price}}<a class="ghcn-tier-compare__cta" href="#/portal/signup/{{id}}/monthly" data-portal="signup/{{id}}/monthly" aria-label="Choose {{name}} monthly">Monthly</a>{{/if}}
                {{#if yearly_price}}<a class="ghcn-tier-compare__cta" href="#/portal/signup/{{id}}/yearly" data-portal="signup/{{id}}/yearly" aria-label="Choose {{name}} yearly">Yearly</a>{{/if}}
              {{/if}}
            {{/match}}
          </td>
        </tr>`;

const tierComparison = growthComponent({
  name: 'tier-comparison',
  type: 'components:members',
  description: 'Responsive Ghost membership tier comparison matrix displaying live monthly/yearly prices, benefits, and Portal CTAs.',
  markup: `{{#if @site.members_enabled}}
{{#unless @site.members_invite_only}}
{{#if @site.allow_self_signup}}
{{#get "tiers" filter="visibility:public+active:true" include="monthly_price,yearly_price,benefits"}}
{{#if tiers}}
<section class="ghcn-tier-compare" data-variant="${choice('ghostcnStyles.variant', ['default', 'striped', 'bordered'])}">
  <header class="ghcn-tier-compare__header">
    <h2 class="ghcn-tier-compare__title">{{#if ghostcnStyles.heading}}{{ghostcnStyles.heading}}{{else}}Compare membership plans{{/if}}</h2>
    {{#if ghostcnStyles.description}}<p class="ghcn-tier-compare__desc">{{ghostcnStyles.description}}</p>{{/if}}
  </header>
  <div class="ghcn-tier-compare__scroll" role="region" aria-label="{{#if ghostcnStyles.heading}}{{ghostcnStyles.heading}}{{else}}Compare membership plans{{/if}}" tabindex="0">
    <table class="ghcn-tier-compare__table">
      <thead>
        <tr>
          <th scope="col">Plan</th>
          <th scope="col">Monthly</th>
          <th scope="col">Yearly</th>
          <th scope="col">Included</th>
          <th scope="col"><span class="ghcn-sr-only">Action</span></th>
        </tr>
      </thead>
      <tbody>
        {{#foreach tiers}}
        {{#match type "free"}}
          ${tierRow}
        {{else}}
          {{#if @site.paid_members_enabled}}
            {{#if monthly_price}}${tierRow}{{else if yearly_price}}${tierRow}{{/if}}
          {{/if}}
        {{/match}}
        {{/foreach}}
      </tbody>
    </table>
  </div>
</section>
{{/if}}
{{/get}}
{{/if}}
{{/unless}}
{{/if}}`,
  css: `.ghcn-tier-compare { ${section} ${wideSection} }
.ghcn-tier-compare *, .ghcn-tier-compare *::before, .ghcn-tier-compare *::after { box-sizing: border-box; }
.ghcn-tier-compare .ghcn-sr-only { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0, 0, 0, 0); white-space: nowrap; border: 0; }
.ghcn-tier-compare__header { display: grid; gap: 6px; margin-bottom: 18px; }
.ghcn-tier-compare__title { ${sectionTitle} margin: 0; }
.ghcn-tier-compare__desc { margin: 0; max-width: 60ch; color: var(--muted-foreground); font-size: ${token('text-small')}; line-height: 1.55; }
.ghcn-tier-compare__scroll { ${surface} overflow-x: auto; box-shadow: 0 1px 2px rgba(0, 0, 0, .04); }
.ghcn-tier-compare__table { width: 100%; border-collapse: collapse; text-align: left; font-size: 14px; }
.ghcn-tier-compare__table thead th { padding: 13px 18px; border-bottom: 1px solid var(--border); background: var(--secondary); color: var(--muted-foreground); font-size: 11.5px; font-weight: 700; letter-spacing: .06em; text-transform: uppercase; white-space: nowrap; }
.ghcn-tier-compare__table tbody th,
.ghcn-tier-compare__table tbody td { padding: 18px; vertical-align: top; border-bottom: 1px solid var(--border); }
.ghcn-tier-compare__table tbody tr:last-child th,
.ghcn-tier-compare__table tbody tr:last-child td { border-bottom: 0; }
.ghcn-tier-compare:where([data-variant="striped"]) .ghcn-tier-compare__table tbody tr:nth-child(even) { background: color-mix(in srgb, var(--secondary) 55%, transparent); }
.ghcn-tier-compare:where([data-variant="bordered"]) .ghcn-tier-compare__table th,
.ghcn-tier-compare:where([data-variant="bordered"]) .ghcn-tier-compare__table td { border-right: 1px solid var(--border); }
.ghcn-tier-compare:where([data-variant="bordered"]) .ghcn-tier-compare__table th:last-child,
.ghcn-tier-compare:where([data-variant="bordered"]) .ghcn-tier-compare__table td:last-child { border-right: 0; }
.ghcn-tier-compare__plan { min-width: 190px; font-weight: 400; }
.ghcn-tier-compare__plan-head { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; }
.ghcn-tier-compare__name { font-size: 16px; font-weight: 700; letter-spacing: -.02em; color: var(--foreground); }
.ghcn-tier-compare__badge { display: inline-flex; align-items: center; padding: 2px 8px; border-radius: 9999px; background: var(--secondary); color: var(--muted-foreground); font-size: 11px; font-weight: 600; }
.ghcn-tier-compare__row.is-paid .ghcn-tier-compare__badge { background: color-mix(in srgb, var(--primary) 12%, var(--background)); color: var(--ghcn-link, var(--primary)); }
.ghcn-tier-compare__plan-desc { margin: 5px 0 0; color: var(--muted-foreground); font-size: 13px; line-height: 1.5; }
.ghcn-tier-compare__price { white-space: nowrap; }
.ghcn-tier-compare__amount { font-size: 18px; font-weight: 700; letter-spacing: -.025em; color: var(--foreground); }
.ghcn-tier-compare__period { margin-left: 2px; font-size: 12px; color: var(--muted-foreground); }
.ghcn-tier-compare__benefits { min-width: 220px; }
.ghcn-tier-compare__list { display: grid; gap: 6px; margin: 0; padding: 0; list-style: none; font-size: 13.5px; color: var(--foreground); }
.ghcn-tier-compare__list li { display: flex; align-items: flex-start; gap: 7px; line-height: 1.4; }
.ghcn-tier-compare__check { flex: 0 0 auto; margin-top: 2px; color: var(--ghcn-link, var(--primary)); }
.ghcn-tier-compare__action { white-space: nowrap; text-align: right; }
.ghcn-tier-compare__cta { display: inline-flex; align-items: center; justify-content: center; min-height: 36px; padding: 0 15px; border: 1px solid transparent; border-radius: ${token('control-radius')}; background: var(--primary); color: var(--primary-foreground); font: inherit; font-size: 13px; font-weight: 600; text-decoration: none; transition: opacity 150ms ease, background-color 150ms ease; }
.ghcn-tier-compare__cta:hover { opacity: .9; }
.ghcn-tier-compare__cta--secondary { background: var(--secondary); color: var(--secondary-foreground); border-color: var(--border); }
.ghcn-tier-compare__cta--secondary:hover { opacity: 1; background: color-mix(in srgb, var(--foreground) 6%, var(--secondary)); }
${focusWithin('.ghcn-tier-compare')}`,
  slots: {
    class: ['ghcn-tier-compare'],
    titleClass: ['ghcn-tier-compare__title'],
    tableClass: ['ghcn-tier-compare__table'],
    buttonClass: ['ghcn-tier-compare__cta']
  },
  parameters: {
    variant: { description: 'Table style: default, striped, or bordered.', default: 'default' },
    heading: { description: 'Section heading text.', default: 'Compare membership plans' },
    description: { description: 'Optional subheading description.' }
  },
  gscanRules: ['GS010-PJ-VALID', 'GS050-MEMBERS-TIERS'],
  notes: 'Uses Ghost native #get tiers helper, {{price}}, and data-portal signup actions.'
});

// 4. social-links
const icons = {
  x: '<svg aria-hidden="true" viewBox="0 0 20 20" width="16" height="16" fill="currentColor"><path d="M15.4 3h2.45l-5.36 6.12L18.8 17h-4.94l-3.87-5.05L5.56 17H3.1l5.73-6.55L2.76 3h5.06l3.5 4.62L15.4 3Zm-.86 12.56h1.36L6.98 4.37H5.52l9.02 11.19Z"/></svg>',
  facebook: '<svg aria-hidden="true" viewBox="0 0 20 20" width="16" height="16" fill="currentColor"><path d="M11.4 17.5v-6.7h2.25l.34-2.62H11.4V6.5c0-.76.21-1.28 1.3-1.28h1.38V2.87c-.24-.03-1.06-.1-2.02-.1-2 0-3.36 1.22-3.36 3.46v1.95H6.45v2.62H8.7v6.7h2.7Z"/></svg>',
  bluesky: '<svg aria-hidden="true" viewBox="0 0 20 20" width="16" height="16" fill="currentColor"><path d="M4.8 3.6C6.9 5.18 9.16 8.38 10 10.12c.84-1.74 3.1-4.94 5.2-6.52 1.52-1.14 3.98-2.02 3.98.78 0 .56-.32 4.7-.5 5.38-.66 2.34-3.04 2.94-5.16 2.58 3.7.62 4.64 2.72 2.6 4.8-3.86 3.96-5.54-.98-5.98-2.26-.08-.24-.12-.36-.14-.36-.02 0-.06.12-.14.36-.44 1.28-2.12 6.22-5.98 2.26-2.04-2.08-1.1-4.18 2.6-4.8-2.12.36-4.5-.24-5.16-2.58-.18-.68-.5-4.82-.5-5.38 0-2.8 2.46-1.92 3.98-.78Z"/></svg>',
  github: '<svg aria-hidden="true" viewBox="0 0 20 20" width="16" height="16" fill="currentColor"><path fill-rule="evenodd" clip-rule="evenodd" d="M10 2.2a7.8 7.8 0 0 0-2.46 15.2c.39.07.53-.17.53-.38v-1.33c-2.17.47-2.63-1.04-2.63-1.04-.35-.9-.87-1.14-.87-1.14-.71-.48.05-.47.05-.47.78.06 1.2.8 1.2.8.7 1.2 1.83.85 2.28.65.07-.5.27-.85.5-1.05-1.73-.2-3.55-.86-3.55-3.85 0-.85.3-1.55.8-2.1-.08-.2-.35-.99.08-2.06 0 0 .66-.21 2.15.8a7.5 7.5 0 0 1 3.92 0c1.49-1.01 2.15-.8 2.15-.8.43 1.07.16 1.86.08 2.06.5.55.8 1.25.8 2.1 0 3-1.82 3.65-3.56 3.84.28.24.53.72.53 1.45v2.15c0 .21.14.46.54.38A7.8 7.8 0 0 0 10 2.2Z"/></svg>',
  linkedin: '<svg aria-hidden="true" viewBox="0 0 20 20" width="16" height="16" fill="currentColor"><path d="M4.6 7.4h2.5v8.2H4.6V7.4Zm1.25-4a1.45 1.45 0 1 1 0 2.9 1.45 1.45 0 0 1 0-2.9ZM8.6 7.4H11v1.12h.03c.33-.63 1.15-1.3 2.37-1.3 2.53 0 3 1.67 3 3.84v4.54h-2.5v-4.02c0-.96-.02-2.2-1.34-2.2-1.34 0-1.54 1.05-1.54 2.13v4.09H8.6V7.4Z"/></svg>',
  youtube: '<svg aria-hidden="true" viewBox="0 0 20 20" width="16" height="16" fill="currentColor"><path d="M17.7 6.2a2.2 2.2 0 0 0-1.55-1.56C14.78 4.26 10 4.26 10 4.26s-4.78 0-6.15.38A2.2 2.2 0 0 0 2.3 6.2C1.92 7.58 1.92 10 1.92 10s0 2.42.38 3.8a2.2 2.2 0 0 0 1.55 1.56c1.37.38 6.15.38 6.15.38s4.78 0 6.15-.38a2.2 2.2 0 0 0 1.55-1.56c.38-1.38.38-3.8.38-3.8s0-2.42-.38-3.8ZM8.4 12.46V7.54L12.64 10 8.4 12.46Z"/></svg>',
  instagram: '<svg aria-hidden="true" viewBox="0 0 20 20" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="3" y="3" width="14" height="14" rx="4"/><circle cx="10" cy="10" r="3.25"/><circle cx="14.2" cy="5.8" r=".75" fill="currentColor" stroke="none"/></svg>',
  email: '<svg aria-hidden="true" viewBox="0 0 20 20" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round"><rect x="2.5" y="4.5" width="15" height="11" rx="2"/><path d="m3.5 6 6.5 4.75L16.5 6"/></svg>',
  rss: '<svg aria-hidden="true" viewBox="0 0 20 20" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M4.5 11.5a4 4 0 0 1 4 4M4.5 6.5a9 9 0 0 1 9 9"/><circle cx="5.25" cy="14.75" r="1.25" fill="currentColor" stroke="none"/></svg>'
};

const socialLinks = growthComponent({
  name: 'social-links',
  type: 'components:layout',
  description: 'Accessible social channel icon bar reading Ghost site accounts with optional Bluesky, GitHub, LinkedIn, YouTube, Instagram, email, and RSS.',
  markup: `<nav class="ghcn-social-links"{{#if showLabels}} data-labels{{/if}} data-variant="${choice('variant', ['default', 'outline', 'ghost', 'pill'])}" data-size="${choice('size', sizes)}" aria-label="{{#if ariaLabel}}{{ariaLabel}}{{else}}Social links{{/if}}">
  {{#if @site.twitter}}
  <a class="ghcn-social-links__link" href="{{social_url type="twitter"}}" target="_blank" rel="noopener noreferrer" aria-label="X / Twitter">${icons.x}<span class="ghcn-social-links__label">X</span></a>
  {{/if}}
  {{#if @site.facebook}}
  <a class="ghcn-social-links__link" href="{{social_url type="facebook"}}" target="_blank" rel="noopener noreferrer" aria-label="Facebook">${icons.facebook}<span class="ghcn-social-links__label">Facebook</span></a>
  {{/if}}
  {{#if bluesky}}
  <a class="ghcn-social-links__link" href="{{bluesky}}" target="_blank" rel="noopener noreferrer" aria-label="Bluesky">${icons.bluesky}<span class="ghcn-social-links__label">Bluesky</span></a>
  {{/if}}
  {{#if github}}
  <a class="ghcn-social-links__link" href="{{github}}" target="_blank" rel="noopener noreferrer" aria-label="GitHub">${icons.github}<span class="ghcn-social-links__label">GitHub</span></a>
  {{/if}}
  {{#if linkedin}}
  <a class="ghcn-social-links__link" href="{{linkedin}}" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">${icons.linkedin}<span class="ghcn-social-links__label">LinkedIn</span></a>
  {{/if}}
  {{#if youtube}}
  <a class="ghcn-social-links__link" href="{{youtube}}" target="_blank" rel="noopener noreferrer" aria-label="YouTube">${icons.youtube}<span class="ghcn-social-links__label">YouTube</span></a>
  {{/if}}
  {{#if instagram}}
  <a class="ghcn-social-links__link" href="{{instagram}}" target="_blank" rel="noopener noreferrer" aria-label="Instagram">${icons.instagram}<span class="ghcn-social-links__label">Instagram</span></a>
  {{/if}}
  {{#if email}}
  <a class="ghcn-social-links__link" href="mailto:{{email}}" aria-label="Email">${icons.email}<span class="ghcn-social-links__label">Email</span></a>
  {{/if}}
  {{#unless hideRss}}
  <a class="ghcn-social-links__link" href="{{#if rssUrl}}{{rssUrl}}{{else}}/rss/{{/if}}" aria-label="RSS feed">${icons.rss}<span class="ghcn-social-links__label">RSS</span></a>
  {{/unless}}
</nav>`,
  css: `.ghcn-social-links { box-sizing: border-box; display: inline-flex; align-items: center; flex-wrap: wrap; gap: 8px; font-family: inherit; }
.ghcn-social-links *, .ghcn-social-links *::before, .ghcn-social-links *::after { box-sizing: border-box; }
.ghcn-social-links__link { display: inline-flex; align-items: center; justify-content: center; gap: 7px; width: 38px; height: 38px; border: 1px solid transparent; border-radius: ${token('control-radius')}; background: var(--secondary); color: var(--foreground); font-size: 13px; font-weight: 500; line-height: 1; text-decoration: none; transition: background-color 150ms ease, border-color 150ms ease, color 150ms ease, transform 150ms ease; }
.ghcn-social-links__link:hover { background: var(--primary); color: var(--primary-foreground); transform: translateY(-1px); }
.ghcn-social-links__label { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0, 0, 0, 0); white-space: nowrap; border: 0; }
.ghcn-social-links:where([data-variant="outline"]) .ghcn-social-links__link { background: var(--card, var(--background)); border-color: var(--border); color: var(--muted-foreground); }
.ghcn-social-links:where([data-variant="outline"]) .ghcn-social-links__link:hover { border-color: var(--foreground); color: var(--foreground); background: var(--secondary); }
.ghcn-social-links:where([data-variant="ghost"]) .ghcn-social-links__link { background: transparent; color: var(--muted-foreground); }
.ghcn-social-links:where([data-variant="ghost"]) .ghcn-social-links__link:hover { background: var(--secondary); color: var(--foreground); transform: none; }
.ghcn-social-links:where([data-variant="pill"]) .ghcn-social-links__link { width: auto; height: 34px; padding: 0 13px; border-radius: 9999px; background: var(--card, var(--background)); border-color: var(--border); color: var(--foreground); }
.ghcn-social-links:where([data-variant="pill"]) .ghcn-social-links__link:hover { border-color: var(--primary); background: var(--secondary); color: var(--foreground); transform: none; }
.ghcn-social-links:where([data-variant="pill"]) .ghcn-social-links__label { position: static; width: auto; height: auto; overflow: visible; clip: auto; }
.ghcn-social-links:where([data-size="sm"]) { gap: 6px; }
.ghcn-social-links:where([data-size="sm"]) .ghcn-social-links__link { width: 32px; height: 32px; font-size: 12px; }
.ghcn-social-links:where([data-size="sm"][data-variant="pill"]) .ghcn-social-links__link { width: auto; height: 28px; padding: 0 10px; }
.ghcn-social-links:where([data-size="lg"]) .ghcn-social-links__link { width: 44px; height: 44px; font-size: 14px; }
.ghcn-social-links:where([data-size="lg"][data-variant="pill"]) .ghcn-social-links__link { width: auto; height: 40px; padding: 0 16px; }
@media (prefers-reduced-motion: reduce) { .ghcn-social-links__link { transition: none; transform: none; } }
${focusWithin('.ghcn-social-links')}`,
  slots: {
    class: ['ghcn-social-links'],
    linkClass: ['ghcn-social-links__link']
  },
  parameters: {
    variant: { description: 'Button style: default, outline, ghost, or pill.', default: 'default' },
    size: { description: 'Button size: sm, default, or lg.', default: 'default' },
    ariaLabel: { description: 'Accessible navigation label.', default: 'Social links' },
    bluesky: { description: 'Optional Bluesky profile URL.' },
    github: { description: 'Optional GitHub profile URL.' },
    linkedin: { description: 'Optional LinkedIn profile URL.' },
    youtube: { description: 'Optional YouTube channel URL.' },
    instagram: { description: 'Optional Instagram profile URL.' },
    email: { description: 'Optional contact email address (without mailto:).' },
    rssUrl: { description: 'Optional RSS feed URL override.', default: '/rss/' },
    hideRss: { description: 'Hide the RSS feed link when true.' }
  },
  notes: 'Uses Ghost native @site.twitter, @site.facebook, social_url, and @site.url/rss/.'
});

module.exports = [subscribeBar, searchTrigger, tierComparison, socialLinks];

const { applyStyleSlots } = require('./component-styling');
const { token, section, wideSection, sectionTitle, cardTitle, surface, focusWithin } = require('./component-defaults');

const choice = (key, values, fallback = 'default') => values
  .filter(value => value !== fallback)
  .reduceRight((otherwise, value) => `{{#match ${key} "${value}"}}${value}{{else}}${otherwise}{{/match}}`, fallback);

function memberComponent({ name, description, markup, css, slots, parameters, scripts = [], gscanRules = ['GS010-PJ-VALID'], notes }) {
  return applyStyleSlots({
    name,
    type: 'components:members',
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

// 1. account-card
const accountCard = memberComponent({
  name: 'account-card',
  description: 'Signed-in Ghost member profile panel with tier badge, Portal management links, sign-out action, and visitor sign-in fallback.',
  markup: `{{#if @site.members_enabled}}
<section class="ghcn-account-card" data-variant="${choice('variant', ['default', 'compact', 'minimal'])}" aria-label="{{#if heading}}{{heading}}{{else}}Member account{{/if}}">
  {{#if @member}}
  <div class="ghcn-account-card__top">
    <div class="ghcn-account-card__avatar" aria-hidden="true">
      {{#if @member.avatar_image}}
      <img src="{{@member.avatar_image}}" alt="" />
      {{else}}
      <span>{{#if @member.name}}{{@member.name.[0]}}{{else}}M{{/if}}</span>
      {{/if}}
    </div>
    <div class="ghcn-account-card__identity">
      <div class="ghcn-account-card__name-row">
        <h3 class="ghcn-account-card__name">{{#if @member.name}}{{@member.name}}{{else}}Member{{/if}}</h3>
        <span class="ghcn-account-card__badge{{#if @member.paid}} is-paid{{/if}}">{{#if @member.paid}}Paid member{{else}}Free member{{/if}}</span>
      </div>
      {{#if @member.email}}<p class="ghcn-account-card__email">{{@member.email}}</p>{{/if}}
    </div>
  </div>
  <div class="ghcn-account-card__actions">
    {{#if @member.paid}}
    <a class="ghcn-account-card__btn ghcn-account-card__btn--primary" href="#/portal/account/plans" data-portal="account/plans">Manage plan</a>
    {{else}}
    {{#if @site.paid_members_enabled}}
    <a class="ghcn-account-card__btn ghcn-account-card__btn--primary" href="#/portal/account/plans" data-portal="account/plans">Upgrade membership</a>
    {{/if}}
    {{/if}}
    <a class="ghcn-account-card__btn ghcn-account-card__btn--outline" href="#/portal/account" data-portal="account">Account settings</a>
    <button type="button" class="ghcn-account-card__btn ghcn-account-card__btn--ghost" data-members-signout>Sign out</button>
  </div>
  {{else}}
  <div class="ghcn-account-card__visitor">
    <h3 class="ghcn-account-card__name">{{#if heading}}{{heading}}{{else}}Sign in to your account{{/if}}</h3>
    <p class="ghcn-account-card__email">{{#if description}}{{description}}{{else}}Manage your newsletter preferences, billing plan, and member-only access.{{/if}}</p>
    <div class="ghcn-account-card__actions">
      <a class="ghcn-account-card__btn ghcn-account-card__btn--primary" href="#/portal/signin" data-portal="signin">Sign in</a>
      {{#unless @site.members_invite_only}}{{#if @site.allow_self_signup}}
      <a class="ghcn-account-card__btn ghcn-account-card__btn--outline" href="#/portal/signup" data-portal="signup">Create free account</a>
      {{/if}}{{/unless}}
    </div>
  </div>
  {{/if}}
</section>
{{/if}}`,
  css: `.ghcn-account-card { ${surface} margin-block: ${token('section-space')}; width: min(100%, 560px); padding: ${token('panel-padding')}; display: grid; gap: 18px; font-family: inherit; box-shadow: 0 1px 2px rgba(0, 0, 0, .04); }
.ghcn-account-card *, .ghcn-account-card *::before, .ghcn-account-card *::after { box-sizing: border-box; }
.ghcn-account-card:where([data-variant="compact"]) { padding: 16px 18px; gap: 14px; }
.ghcn-account-card:where([data-variant="minimal"]) { background: transparent; border: 0; border-block: 1px solid var(--border); border-radius: 0; padding: 18px 0; box-shadow: none; }
.ghcn-account-card__top { display: flex; align-items: center; gap: 14px; min-width: 0; }
.ghcn-account-card__avatar { flex: 0 0 48px; width: 48px; height: 48px; border-radius: 9999px; overflow: hidden; display: grid; place-items: center; background: var(--secondary); color: var(--foreground); border: 1px solid var(--border); font-size: 18px; font-weight: 700; text-transform: uppercase; }
.ghcn-account-card__avatar img { width: 100%; height: 100%; object-fit: cover; display: block; }
.ghcn-account-card__identity { flex: 1 1 auto; min-width: 0; display: grid; gap: 3px; }
.ghcn-account-card__name-row { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; }
.ghcn-account-card__name { ${cardTitle} margin: 0; font-size: 17px; }
.ghcn-account-card__badge { display: inline-flex; align-items: center; padding: 2px 9px; border-radius: 9999px; background: var(--secondary); color: var(--muted-foreground); font-size: 11.5px; font-weight: 600; }
.ghcn-account-card__badge.is-paid { background: color-mix(in srgb, var(--primary) 13%, var(--background)); color: var(--primary); }
.ghcn-account-card__email { margin: 0; color: var(--muted-foreground); font-size: 13.5px; line-height: 1.5; overflow-wrap: anywhere; }
.ghcn-account-card__visitor { display: grid; gap: 8px; }
.ghcn-account-card__actions { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; padding-top: 4px; }
.ghcn-account-card__btn { display: inline-flex; align-items: center; justify-content: center; min-height: 36px; padding: 0 14px; border: 1px solid transparent; border-radius: ${token('control-radius')}; font: inherit; font-size: 13px; font-weight: 600; line-height: 1; text-decoration: none; cursor: pointer; transition: opacity 150ms ease, background-color 150ms ease, border-color 150ms ease; }
.ghcn-account-card__btn--primary { background: var(--primary); color: var(--primary-foreground); }
.ghcn-account-card__btn--primary:hover { opacity: .9; }
.ghcn-account-card__btn--outline { background: var(--background); color: var(--foreground); border-color: var(--border); }
.ghcn-account-card__btn--outline:hover { background: var(--secondary); }
.ghcn-account-card__btn--ghost { background: transparent; color: var(--muted-foreground); }
.ghcn-account-card__btn--ghost:hover { background: var(--secondary); color: var(--foreground); }
${focusWithin('.ghcn-account-card')}`,
  slots: {
    class: ['ghcn-account-card'],
    titleClass: ['ghcn-account-card__name'],
    buttonClass: ['ghcn-account-card__btn']
  },
  parameters: {
    variant: { description: 'Card framing: default, compact, or minimal.', options: ['default', 'compact', 'minimal'], default: 'default' },
    heading: { description: 'Visitor fallback heading when no member is signed in.', default: 'Sign in to your account' },
    description: { description: 'Visitor fallback description when no member is signed in.' }
  },
  gscanRules: ['GS010-PJ-VALID', 'GS050-MEMBERS-SIGNOUT'],
  notes: 'Uses Ghost native @member properties, data-portal routes, and data-members-signout.'
});

// 2. sticky-subscribe
const stickySubscribeScript = `/* ghostcn sticky-subscribe: scroll-triggered dismissible subscribe prompt, CSP-safe, repeat-safe. */
(() => {
  const KEY = 'ghcn-sticky-sub-dismissed';

  function isDismissed(id) {
    try { return sessionStorage.getItem(KEY + ':' + id) === '1'; } catch { return false; }
  }

  function dismiss(el, id) {
    el.hidden = true;
    el.dataset.visible = 'false';
    try { sessionStorage.setItem(KEY + ':' + id, '1'); } catch {}
  }

  function init() {
    document.querySelectorAll('[data-ghcn-sticky-sub]').forEach(el => {
      if (el.dataset.ghcnStickySubReady) return;
      el.dataset.ghcnStickySubReady = 'true';
      const id = el.dataset.dismissKey || 'default';
      const always = el.dataset.alwaysVisible === 'true';
      if (!always && isDismissed(id)) {
        el.hidden = true;
        return;
      }
      const closeBtn = el.querySelector('[data-sticky-sub-close]');
      if (closeBtn) closeBtn.addEventListener('click', () => dismiss(el, id));
      if (always) {
        el.hidden = false;
        el.dataset.visible = 'true';
        return;
      }
      const pct = Math.min(95, Math.max(5, Number(el.dataset.threshold) || 35));
      let footerInView = false;
      const update = () => {
        if (el.hidden) return;
        const doc = document.documentElement;
        const max = doc.scrollHeight - window.innerHeight;
        const ratio = max > 40 ? (window.scrollY / max) * 100 : 0;
        el.dataset.visible = (!footerInView && ratio >= pct) ? 'true' : 'false';
      };
      const footers = document.querySelectorAll('body > footer, .folio-footer, .ghcn-footer');
      const footer = footers[footers.length - 1] || document.querySelector('footer');
      if (footer && typeof IntersectionObserver !== 'undefined') {
        const io = new IntersectionObserver(entries => {
          footerInView = entries.some(entry => entry.isIntersecting);
          update();
        }, { threshold: 0.05 });
        io.observe(footer);
      }
      update();
      window.addEventListener('scroll', update, { passive: true });
      window.addEventListener('resize', update, { passive: true });
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init, { once: true });
  else init();
})();`;

const stickySubscribe = memberComponent({
  name: 'sticky-subscribe',
  description: 'Scroll-triggered, session-dismissible native Ghost subscribe prompt that hides automatically for signed-in members.',
  markup: `{{#if @site.members_enabled}}
{{#unless @site.members_invite_only}}
{{#if @site.allow_self_signup}}
{{#unless @member}}
<aside
  class="ghcn-sticky-sub"
  data-ghcn-sticky-sub
  data-variant="${choice('variant', ['default', 'bar', 'minimal'])}"
  data-threshold="{{#if threshold}}{{threshold}}{{else}}35{{/if}}"
  data-always-visible="{{#if alwaysVisible}}true{{else}}false{{/if}}"
  data-dismiss-key="{{#if dismissKey}}{{dismissKey}}{{else}}default{{/if}}"
  data-visible="{{#if alwaysVisible}}true{{else}}false{{/if}}"
  aria-label="{{#if heading}}{{heading}}{{else}}Subscribe to newsletter{{/if}}"
>
  <div class="ghcn-sticky-sub__copy">
    <p class="ghcn-sticky-sub__title">{{#if heading}}{{heading}}{{else}}Enjoying this story?{{/if}}</p>
    {{#if description}}<p class="ghcn-sticky-sub__desc">{{description}}</p>{{/if}}
  </div>
  {{#if @site.portal_signup_checkbox_required}}
  <a class="ghcn-sticky-sub__btn" href="#/portal/signup" data-portal="signup">{{#if buttonText}}{{buttonText}}{{else}}Subscribe{{/if}}</a>
  {{else}}
  <form class="ghcn-sticky-sub__form" data-members-form="subscribe">
    <input class="ghcn-sticky-sub__input" data-members-email type="email" autocomplete="email" required aria-label="Email address" placeholder="{{#if placeholder}}{{placeholder}}{{else}}you@example.com{{/if}}" />
    <button class="ghcn-sticky-sub__btn" type="submit">{{#if buttonText}}{{buttonText}}{{else}}Subscribe{{/if}}</button>
    <span class="ghcn-sticky-sub__msg ghcn-sticky-sub__msg--ok" role="status" data-members-success>Check your inbox to confirm.</span>
    <span class="ghcn-sticky-sub__msg ghcn-sticky-sub__msg--err" role="alert" data-members-error>Enter a valid email.</span>
  </form>
  {{/if}}
  <button type="button" class="ghcn-sticky-sub__close" data-sticky-sub-close aria-label="Dismiss subscribe prompt">
    <svg aria-hidden="true" viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M4 4l8 8M12 4l-8 8"/></svg>
  </button>
</aside>
{{/unless}}
{{/if}}
{{/unless}}
{{/if}}`,
  css: `.ghcn-sticky-sub { ${surface} position: fixed; right: 20px; bottom: 20px; z-index: 45; width: min(calc(100vw - 32px), 380px); padding: 18px 42px 18px 18px; display: grid; gap: 12px; font-family: inherit; box-shadow: 0 14px 36px rgba(0, 0, 0, .14), 0 2px 6px rgba(0, 0, 0, .06); opacity: 0; pointer-events: none; transform: translateY(14px); transition: opacity 200ms ease, transform 200ms ease; }
.ghcn-sticky-sub *, .ghcn-sticky-sub *::before, .ghcn-sticky-sub *::after { box-sizing: border-box; }
.ghcn-sticky-sub[hidden] { display: none; }
.ghcn-sticky-sub[data-visible="true"] { opacity: 1; pointer-events: auto; transform: translateY(0); }
.ghcn-sticky-sub[data-always-visible="true"] { position: relative; right: auto; bottom: auto; z-index: auto; width: 100%; max-width: 440px; }
.ghcn-sticky-sub:where([data-variant="bar"]) { left: 16px; right: 16px; bottom: 16px; width: auto; max-width: 960px; margin-inline: auto; padding: 14px 48px 14px 20px; display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 12px 20px; }
.ghcn-sticky-sub:where([data-variant="bar"][data-always-visible="true"]) { left: auto; right: auto; bottom: auto; width: 100%; }
.ghcn-sticky-sub:where([data-variant="minimal"]) { border-radius: 9999px; padding: 10px 44px 10px 18px; display: flex; flex-wrap: wrap; align-items: center; gap: 10px; max-width: 560px; }
.ghcn-sticky-sub__copy { display: grid; gap: 3px; min-width: 0; }
.ghcn-sticky-sub__title { margin: 0; font-size: 14.5px; font-weight: 700; letter-spacing: -.015em; color: var(--foreground); }
.ghcn-sticky-sub__desc { margin: 0; font-size: 12.5px; line-height: 1.45; color: var(--muted-foreground); }
.ghcn-sticky-sub__form { display: flex; flex-wrap: wrap; align-items: center; gap: 6px; margin: 0; flex: 1 1 240px; }
.ghcn-sticky-sub__input { flex: 1 1 150px; min-width: 0; height: 36px; padding: 0 11px; border: 1px solid var(--input, var(--border)); border-radius: ${token('control-radius')}; background: var(--background); color: var(--foreground); font: inherit; font-size: 13.5px; }
.ghcn-sticky-sub:where([data-variant="minimal"]) .ghcn-sticky-sub__input { border-radius: 9999px; }
.ghcn-sticky-sub__btn { flex: 0 0 auto; display: inline-flex; align-items: center; justify-content: center; height: 36px; padding: 0 14px; border: 1px solid transparent; border-radius: ${token('control-radius')}; background: var(--primary); color: var(--primary-foreground); font: inherit; font-size: 13px; font-weight: 600; text-decoration: none; white-space: nowrap; cursor: pointer; transition: opacity 150ms ease; }
.ghcn-sticky-sub:where([data-variant="minimal"]) .ghcn-sticky-sub__btn { border-radius: 9999px; }
.ghcn-sticky-sub__btn:hover { opacity: .9; }
.ghcn-sticky-sub__msg { display: none; flex-basis: 100%; font-size: 12px; font-weight: 500; }
.ghcn-sticky-sub__form.success .ghcn-sticky-sub__msg--ok { display: block; color: var(--success, #15803d); }
.ghcn-sticky-sub__form.error .ghcn-sticky-sub__msg--err { display: block; color: var(--destructive, #dc2626); }
.ghcn-sticky-sub__close { position: absolute; top: 10px; right: 10px; display: inline-flex; align-items: center; justify-content: center; width: 26px; height: 26px; border: 0; border-radius: 9999px; background: transparent; color: var(--muted-foreground); cursor: pointer; transition: background-color 150ms ease, color 150ms ease; }
.ghcn-sticky-sub__close:hover { background: var(--secondary); color: var(--foreground); }
@media (prefers-reduced-motion: reduce) { .ghcn-sticky-sub { transition: none; transform: none; } }
${focusWithin('.ghcn-sticky-sub')}`,
  slots: {
    class: ['ghcn-sticky-sub'],
    titleClass: ['ghcn-sticky-sub__title'],
    buttonClass: ['ghcn-sticky-sub__btn']
  },
  parameters: {
    variant: { description: 'Prompt style: default (floating card), bar (bottom banner), or minimal (pill).', options: ['default', 'bar', 'minimal'], default: 'default' },
    heading: { description: 'Short prompt headline.', default: 'Enjoying this story?' },
    description: { description: 'Optional subtext line.' },
    placeholder: { description: 'Email placeholder text.', default: 'you@example.com' },
    buttonText: { description: 'Submit button label.', default: 'Subscribe' },
    threshold: { description: 'Scroll depth percentage (5-95) before showing.', default: '35' },
    dismissKey: { description: 'Session storage key suffix for dismissal.', default: 'default' },
    alwaysVisible: { description: 'Keep rendered inline without scroll gating when true.' }
  },
  scripts: [{ name: 'sticky-subscribe.js', type: 'js', target: 'assets/js/components/sticky-subscribe.js', content: stickySubscribeScript }],
  gscanRules: ['GS010-PJ-VALID', 'GS050-MEMBERS-FORM'],
  notes: 'Uses Ghost native data-members-form, Portal checkbox fallback, and CSP-safe sessionStorage dismissal.'
});

// 3. faq-section
const faqChevron = '<svg class="ghcn-faq__chevron" aria-hidden="true" viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="m4 6 4 4 4-4"/></svg>';

const faqSection = memberComponent({
  name: 'faq-section',
  description: 'Zero-JS membership FAQ block with native details disclosures and Schema.org FAQPage microdata.',
  markup: `<section class="ghcn-faq" data-variant="${choice('variant', ['default', 'bordered', 'split'])}" itemscope itemtype="https://schema.org/FAQPage">
  <header class="ghcn-faq__header">
    {{#if eyebrow}}<span class="ghcn-faq__eyebrow">{{eyebrow}}</span>{{/if}}
    <h2 class="ghcn-faq__title">{{#if heading}}{{heading}}{{else}}Frequently asked questions{{/if}}</h2>
    {{#if description}}<p class="ghcn-faq__desc">{{description}}</p>{{/if}}
  </header>
  <div class="ghcn-faq__list">
    <details class="ghcn-faq__item" open itemscope itemprop="mainEntity" itemtype="https://schema.org/Question">
      <summary class="ghcn-faq__q" itemprop="name"><span>{{#if q1}}{{q1}}{{else}}How does paid membership work?{{/if}}</span>${faqChevron}</summary>
      <div class="ghcn-faq__a" itemscope itemprop="acceptedAnswer" itemtype="https://schema.org/Answer"><p itemprop="text">{{#if a1}}{{a1}}{{else}}Choose a monthly or annual tier in Ghost Portal for instant access to member-only stories, full archives, and community discussions.{{/if}}</p></div>
    </details>
    {{#if q2}}
    <details class="ghcn-faq__item" itemscope itemprop="mainEntity" itemtype="https://schema.org/Question">
      <summary class="ghcn-faq__q" itemprop="name"><span>{{q2}}</span>${faqChevron}</summary>
      <div class="ghcn-faq__a" itemscope itemprop="acceptedAnswer" itemtype="https://schema.org/Answer"><p itemprop="text">{{a2}}</p></div>
    </details>
    {{else}}
    <details class="ghcn-faq__item" itemscope itemprop="mainEntity" itemtype="https://schema.org/Question">
      <summary class="ghcn-faq__q" itemprop="name"><span>Can I cancel or switch plans anytime?</span>${faqChevron}</summary>
      <div class="ghcn-faq__a" itemscope itemprop="acceptedAnswer" itemtype="https://schema.org/Answer"><p itemprop="text">Yes. Open your Ghost Portal account menu at any time to switch between monthly and yearly billing or cancel with one click.</p></div>
    </details>
    {{/if}}
    {{#if q3}}
    <details class="ghcn-faq__item" itemscope itemprop="mainEntity" itemtype="https://schema.org/Question">
      <summary class="ghcn-faq__q" itemprop="name"><span>{{q3}}</span>${faqChevron}</summary>
      <div class="ghcn-faq__a" itemscope itemprop="acceptedAnswer" itemtype="https://schema.org/Answer"><p itemprop="text">{{a3}}</p></div>
    </details>
    {{else}}
    <details class="ghcn-faq__item" itemscope itemprop="mainEntity" itemtype="https://schema.org/Question">
      <summary class="ghcn-faq__q" itemprop="name"><span>Will I receive new posts by email?</span>${faqChevron}</summary>
      <div class="ghcn-faq__a" itemscope itemprop="acceptedAnswer" itemtype="https://schema.org/Answer"><p itemprop="text">Every new issue is delivered straight to your inbox, and you can toggle individual newsletters on or off in your account settings.</p></div>
    </details>
    {{/if}}
    {{#if q4}}
    <details class="ghcn-faq__item" itemscope itemprop="mainEntity" itemtype="https://schema.org/Question">
      <summary class="ghcn-faq__q" itemprop="name"><span>{{q4}}</span>${faqChevron}</summary>
      <div class="ghcn-faq__a" itemscope itemprop="acceptedAnswer" itemtype="https://schema.org/Answer"><p itemprop="text">{{a4}}</p></div>
    </details>
    {{/if}}
  </div>
</section>`,
  css: `.ghcn-faq { ${section} ${wideSection} display: grid; gap: 24px; }
.ghcn-faq *, .ghcn-faq *::before, .ghcn-faq *::after { box-sizing: border-box; }
.ghcn-faq__header { display: grid; gap: 8px; max-width: 58ch; }
.ghcn-faq__eyebrow { font-size: 11.5px; font-weight: 700; letter-spacing: .08em; text-transform: uppercase; color: var(--primary); }
.ghcn-faq__title { ${sectionTitle} margin: 0; }
.ghcn-faq__desc { margin: 0; color: var(--muted-foreground); font-size: ${token('text-small')}; line-height: 1.6; }
.ghcn-faq__list { display: grid; gap: 10px; }
.ghcn-faq__item { ${surface} overflow: hidden; transition: border-color 150ms ease; }
.ghcn-faq__item[open] { border-color: color-mix(in srgb, var(--foreground) 22%, var(--border)); }
.ghcn-faq__q { display: flex; align-items: center; justify-content: space-between; gap: 16px; padding: 16px 20px; list-style: none; font-size: 15.5px; font-weight: 600; color: var(--foreground); cursor: pointer; }
.ghcn-faq__q::-webkit-details-marker { display: none; }
.ghcn-faq__chevron { flex: 0 0 auto; color: var(--muted-foreground); transition: transform 180ms ease; }
.ghcn-faq__item[open] .ghcn-faq__chevron { transform: rotate(180deg); color: var(--foreground); }
.ghcn-faq__a { padding: 0 20px 18px; color: var(--muted-foreground); font-size: 14.5px; line-height: 1.65; }
.ghcn-faq__a p { margin: 0; }
.ghcn-faq:where([data-variant="bordered"]) .ghcn-faq__list { gap: 0; border-top: 1px solid var(--border); }
.ghcn-faq:where([data-variant="bordered"]) .ghcn-faq__item { background: transparent; border: 0; border-bottom: 1px solid var(--border); border-radius: 0; }
.ghcn-faq:where([data-variant="bordered"]) .ghcn-faq__q { padding: 18px 4px; }
.ghcn-faq:where([data-variant="bordered"]) .ghcn-faq__a { padding: 0 4px 18px; }
@media (min-width: 820px) {
  .ghcn-faq:where([data-variant="split"]) { grid-template-columns: minmax(0, .8fr) minmax(0, 1.2fr); align-items: start; gap: 40px; }
}
@media (prefers-reduced-motion: reduce) { .ghcn-faq__chevron { transition: none; } }
${focusWithin('.ghcn-faq')}`,
  slots: {
    class: ['ghcn-faq'],
    titleClass: ['ghcn-faq__title'],
    itemClass: ['ghcn-faq__item']
  },
  parameters: {
    variant: { description: 'Layout style: default, bordered, or split.', options: ['default', 'bordered', 'split'], default: 'default' },
    eyebrow: { description: 'Optional uppercase label above the title.' },
    heading: { description: 'Section heading.', default: 'Frequently asked questions' },
    description: { description: 'Optional introductory sentence.' },
    q1: { description: 'Question 1 text.' },
    a1: { description: 'Answer 1 text.' },
    q2: { description: 'Question 2 text.' },
    a2: { description: 'Answer 2 text.' },
    q3: { description: 'Question 3 text.' },
    a3: { description: 'Answer 3 text.' },
    q4: { description: 'Optional Question 4 text.' },
    a4: { description: 'Optional Answer 4 text.' }
  },
  notes: 'Zero-JS native <details> disclosures with Schema.org FAQPage structured data.'
});

// 4. stat-strip
const statStrip = memberComponent({
  name: 'stat-strip',
  description: 'Editorial social-proof and publication metrics strip for About and Subscribe landing pages.',
  markup: `<section class="ghcn-stat-strip" data-variant="${choice('variant', ['default', 'cards', 'minimal'])}" aria-label="{{#if heading}}{{heading}}{{else}}Publication metrics{{/if}}">
  {{#if heading}}<h2 class="ghcn-stat-strip__heading">{{heading}}</h2>{{/if}}
  <dl class="ghcn-stat-strip__grid">
    <div class="ghcn-stat-strip__item">
      <dt class="ghcn-stat-strip__label">{{#if stat1Label}}{{stat1Label}}{{else}}Active readers{{/if}}</dt>
      <dd class="ghcn-stat-strip__value">{{#if stat1Value}}{{stat1Value}}{{else}}14,200+{{/if}}</dd>
    </div>
    <div class="ghcn-stat-strip__item">
      <dt class="ghcn-stat-strip__label">{{#if stat2Label}}{{stat2Label}}{{else}}Published issues{{/if}}</dt>
      <dd class="ghcn-stat-strip__value">{{#if stat2Value}}{{stat2Value}}{{else}}180+{{/if}}</dd>
    </div>
    <div class="ghcn-stat-strip__item">
      <dt class="ghcn-stat-strip__label">{{#if stat3Label}}{{stat3Label}}{{else}}Open rate{{/if}}</dt>
      <dd class="ghcn-stat-strip__value">{{#if stat3Value}}{{stat3Value}}{{else}}54%{{/if}}</dd>
    </div>
    {{#if stat4Value}}
    <div class="ghcn-stat-strip__item">
      <dt class="ghcn-stat-strip__label">{{stat4Label}}</dt>
      <dd class="ghcn-stat-strip__value">{{stat4Value}}</dd>
    </div>
    {{/if}}
  </dl>
</section>`,
  css: `.ghcn-stat-strip { ${section} ${wideSection} }
.ghcn-stat-strip *, .ghcn-stat-strip *::before, .ghcn-stat-strip *::after { box-sizing: border-box; }
.ghcn-stat-strip__heading { ${sectionTitle} margin: 0 0 18px; font-size: 20px; }
.ghcn-stat-strip__grid { ${surface} display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 170px), 1fr)); margin: 0; overflow: hidden; box-shadow: 0 1px 2px rgba(0, 0, 0, .03); }
.ghcn-stat-strip__item { display: flex; flex-direction: column-reverse; gap: 4px; padding: 22px 24px; border-bottom: 1px solid var(--border); }
@media (min-width: 600px) {
  .ghcn-stat-strip__item { border-bottom: 0; border-right: 1px solid var(--border); }
  .ghcn-stat-strip__item:last-child { border-right: 0; }
}
.ghcn-stat-strip__item:last-child { border-bottom: 0; }
.ghcn-stat-strip__value { margin: 0; font-size: clamp(24px, 3vw, 34px); font-weight: 700; line-height: 1.1; letter-spacing: -.035em; font-variant-numeric: tabular-nums; color: var(--foreground); }
.ghcn-stat-strip__label { font-size: 13px; font-weight: 500; color: var(--muted-foreground); }
.ghcn-stat-strip:where([data-variant="cards"]) .ghcn-stat-strip__grid { background: transparent; border: 0; border-radius: 0; box-shadow: none; gap: 14px; overflow: visible; }
.ghcn-stat-strip:where([data-variant="cards"]) .ghcn-stat-strip__item { ${surface} border: 1px solid var(--border); box-shadow: 0 1px 2px rgba(0, 0, 0, .03); }
.ghcn-stat-strip:where([data-variant="minimal"]) .ghcn-stat-strip__grid { background: transparent; border: 0; border-block: 1px solid var(--border); border-radius: 0; box-shadow: none; }
.ghcn-stat-strip:where([data-variant="minimal"]) .ghcn-stat-strip__item { border-right: 0; padding: 20px 16px; }`,
  slots: {
    class: ['ghcn-stat-strip'],
    itemClass: ['ghcn-stat-strip__item'],
    valueClass: ['ghcn-stat-strip__value'],
    labelClass: ['ghcn-stat-strip__label']
  },
  parameters: {
    variant: { description: 'Presentation: default (unified panel), cards, or minimal.', options: ['default', 'cards', 'minimal'], default: 'default' },
    heading: { description: 'Optional heading above the stats.' },
    stat1Value: { description: 'First metric value.', default: '14,200+' },
    stat1Label: { description: 'First metric label.', default: 'Active readers' },
    stat2Value: { description: 'Second metric value.', default: '180+' },
    stat2Label: { description: 'Second metric label.', default: 'Published issues' },
    stat3Value: { description: 'Third metric value.', default: '54%' },
    stat3Label: { description: 'Third metric label.', default: 'Open rate' },
    stat4Value: { description: 'Optional fourth metric value.' },
    stat4Label: { description: 'Optional fourth metric label.' }
  },
  notes: 'Pure CSS semantic definition list (<dl>) with tabular numbers.'
});

module.exports = [accountCard, stickySubscribe, faqSection, statStrip];

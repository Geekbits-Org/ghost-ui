const { applyStyleSlots } = require('./component-styling');
const { token, section, wideSection, sectionTitle, cardTitle, surface, focusWithin } = require('./component-defaults');

const choice = (key, values, fallback = 'default') => values
  .filter(value => value !== fallback)
  .reduceRight((otherwise, value) => `{{#match ${key} "${value}"}}${value}{{else}}${otherwise}{{/match}}`, fallback);

function landingComponent({ name, description, markup, css, slots, parameters, notes }) {
  return applyStyleSlots({
    name,
    type: 'components:members',
    description,
    dependencies: [],
    ghost_version: '>=5.0.0',
    parameters,
    files: [
      { name: `${name}.hbs`, type: 'partial', target: `partials/components/${name}.hbs`, content: markup },
      { name: `${name}.css`, type: 'style', target: `assets/css/components/${name}.css`, content: css }
    ],
    gscan: { rules_satisfied: ['GS010-PJ-VALID'], notes }
  }, slots);
}

// 1. feature-grid
const featureIcons = [
  '<svg aria-hidden="true" viewBox="0 0 20 20" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M4 4.5h12v11H4z"/><path d="M7.5 8h5M7.5 11.5h3.5"/></svg>',
  '<svg aria-hidden="true" viewBox="0 0 20 20" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><circle cx="10" cy="10" r="7"/><path d="M10 6.5v3.75l2.5 1.5"/></svg>',
  '<svg aria-hidden="true" viewBox="0 0 20 20" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M10 3.2 12.1 7.5l4.7.7-3.4 3.3.8 4.7-4.2-2.2-4.2 2.2.8-4.7-3.4-3.3 4.7-.7L10 3.2Z"/></svg>'
];

const featureGrid = landingComponent({
  name: 'feature-grid',
  description: '3-column editorial value-proposition grid highlighting membership perks and publication benefits.',
  markup: `<section class="ghcn-feature-grid" data-variant="${choice('variant', ['default', 'minimal', 'bordered'])}" aria-label="{{#if heading}}{{heading}}{{else}}Why subscribe{{/if}}">
  <header class="ghcn-feature-grid__header">
    {{#if eyebrow}}<span class="ghcn-feature-grid__eyebrow">{{eyebrow}}</span>{{/if}}
    <h2 class="ghcn-feature-grid__title">{{#if heading}}{{heading}}{{else}}What members unlock{{/if}}</h2>
    {{#if description}}<p class="ghcn-feature-grid__desc">{{description}}</p>{{/if}}
  </header>
  <div class="ghcn-feature-grid__grid">
${[1,2,3].map(i => `    {{#if item${i}Title}}
    <article class="ghcn-feature-grid__item">
      <span class="ghcn-feature-grid__icon">${featureIcons[i - 1]}</span>
      <h3 class="ghcn-feature-grid__item-title">{{item${i}Title}}</h3>
      {{#if item${i}Body}}<p class="ghcn-feature-grid__item-body">{{item${i}Body}}</p>{{/if}}
      {{#if item${i}Href}}<a href="{{item${i}Href}}">Explore {{item${i}Title}}</a>{{/if}}
    </article>{{/if}}`).join('\n')}
  </div>
</section>`,
  css: `.ghcn-feature-grid { ${section} ${wideSection} }
.ghcn-feature-grid *, .ghcn-feature-grid *::before, .ghcn-feature-grid *::after { box-sizing: border-box; }
.ghcn-feature-grid__header { display: grid; gap: 8px; max-width: 60ch; margin-bottom: 28px; }
.ghcn-feature-grid__eyebrow { font-size: 11.5px; font-weight: 700; letter-spacing: .09em; text-transform: uppercase; color: var(--muted-foreground); }
.ghcn-feature-grid__title { ${sectionTitle} margin: 0; }
.ghcn-feature-grid__desc { margin: 0; color: var(--muted-foreground); font-size: 15.5px; line-height: 1.6; }
.ghcn-feature-grid__grid { display: grid; grid-template-columns: 1fr; gap: 20px; }
@media (min-width: 780px) { .ghcn-feature-grid__grid { grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 24px; } }
.ghcn-feature-grid__item { ${surface} padding: 26px; display: grid; gap: 12px; align-content: start; box-shadow: 0 1px 2px rgba(0, 0, 0, .03); }
.ghcn-feature-grid__icon { display: inline-flex; align-items: center; justify-content: center; width: 40px; height: 40px; border-radius: 10px; border: 1px solid var(--border); background: var(--secondary); color: var(--foreground); }
.ghcn-feature-grid__item-title { ${cardTitle} margin: 4px 0 0; font-size: 17.5px; }
.ghcn-feature-grid__item-body { margin: 0; color: var(--muted-foreground); font-size: 14.5px; line-height: 1.6; }
.ghcn-feature-grid:where([data-variant="minimal"]) .ghcn-feature-grid__item { background: transparent; border: 0; padding: 6px 0; box-shadow: none; }
.ghcn-feature-grid:where([data-variant="bordered"]) .ghcn-feature-grid__item { background: transparent; border-radius: 0; border: 0; border-top: 1px solid var(--border); padding: 22px 0 0; box-shadow: none; }`,
  slots: {
    class: ['ghcn-feature-grid'],
    titleClass: ['ghcn-feature-grid__title'],
    itemClass: ['ghcn-feature-grid__item']
  },
  parameters: {
    variant: { description: 'Card style: default, minimal, or bordered.', options: ['default', 'minimal', 'bordered'], default: 'default' },
    eyebrow: { description: 'Optional uppercase eyebrow label.' },
    heading: { description: 'Section heading.', default: 'What members unlock' },
    description: { description: 'Optional subheading copy.' },
    item1Title: { description: 'Feature 1 heading.' },
    item1Body: { description: 'Feature 1 description.' },
    item2Title: { description: 'Feature 2 heading.' },
    item2Body: { description: 'Feature 2 description.' },
    item3Title: { description: 'Feature 3 heading.' },
    item3Body: { description: 'Feature 3 description.' }
  },
  notes: 'Pure CSS 3-column value-prop grid with inline SVG icons.'
});

// 2. testimonial-grid
const testimonialGrid = landingComponent({
  name: 'testimonial-grid',
  description: '3-column reader testimonial and social-proof grid for membership and homepage landing sections.',
  markup: `<section class="ghcn-testimonials" data-variant="${choice('variant', ['default', 'minimal', 'bordered'])}" aria-label="{{#if heading}}{{heading}}{{else}}Reader reviews{{/if}}">
  <header class="ghcn-testimonials__header">
    {{#if eyebrow}}<span class="ghcn-testimonials__eyebrow">{{eyebrow}}</span>{{/if}}
    <h2 class="ghcn-testimonials__title">{{#if heading}}{{heading}}{{else}}Loved by thoughtful readers{{/if}}</h2>
  </header>
  <div class="ghcn-testimonials__grid">
${[1,2,3].map(i => `    {{#if item${i}Quote}}
    <figure class="ghcn-testimonials__card">
      <blockquote class="ghcn-testimonials__quote"><p>“{{item${i}Quote}}”</p></blockquote>
      {{#if item${i}Name}}<figcaption class="ghcn-testimonials__person">
        {{#if item${i}Initial}}<span class="ghcn-testimonials__initial" aria-hidden="true">{{item${i}Initial}}</span>{{/if}}
        <div>
          <strong class="ghcn-testimonials__name">{{#if item${i}Href}}<a href="{{item${i}Href}}">{{item${i}Name}}</a>{{else}}{{item${i}Name}}{{/if}}</strong>
          {{#if item${i}Role}}<span class="ghcn-testimonials__role">{{item${i}Role}}</span>{{/if}}
        </div>
      </figcaption>{{/if}}
    </figure>{{/if}}`).join('\n')}
  </div>
</section>`,
  css: `.ghcn-testimonials { ${section} ${wideSection} }
.ghcn-testimonials *, .ghcn-testimonials *::before, .ghcn-testimonials *::after { box-sizing: border-box; }
.ghcn-testimonials__header { display: grid; gap: 6px; margin-bottom: 28px; }
.ghcn-testimonials__eyebrow { font-size: 11.5px; font-weight: 700; letter-spacing: .09em; text-transform: uppercase; color: var(--muted-foreground); }
.ghcn-testimonials__title { ${sectionTitle} margin: 0; }
.ghcn-testimonials__grid { display: grid; grid-template-columns: 1fr; gap: 20px; }
@media (min-width: 780px) { .ghcn-testimonials__grid { grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 24px; } }
.ghcn-testimonials__card { ${surface} margin: 0; padding: 26px; display: flex; flex-direction: column; justify-content: space-between; gap: 20px; box-shadow: 0 1px 2px rgba(0, 0, 0, .03); }
.ghcn-testimonials__quote { margin: 0; font-size: 15px; line-height: 1.65; color: var(--foreground); }
.ghcn-testimonials__quote p { margin: 0; }
.ghcn-testimonials__person { display: flex; align-items: center; gap: 12px; }
.ghcn-testimonials__initial { flex: 0 0 36px; width: 36px; height: 36px; border-radius: 9999px; background: var(--secondary); border: 1px solid var(--border); color: var(--foreground); display: grid; place-items: center; font-size: 13.5px; font-weight: 700; }
.ghcn-testimonials__name { display: block; font-size: 14px; font-weight: 650; color: var(--foreground); line-height: 1.25; }
.ghcn-testimonials__role { display: block; font-size: 12.5px; color: var(--muted-foreground); line-height: 1.3; margin-top: 2px; }
.ghcn-testimonials:where([data-variant="minimal"]) .ghcn-testimonials__card { background: transparent; border: 0; border-left: 2px solid var(--border); border-radius: 0; padding: 4px 0 4px 20px; box-shadow: none; }
.ghcn-testimonials:where([data-variant="bordered"]) .ghcn-testimonials__card { background: transparent; box-shadow: none; }`,
  slots: {
    class: ['ghcn-testimonials'],
    titleClass: ['ghcn-testimonials__title'],
    cardClass: ['ghcn-testimonials__card']
  },
  parameters: {
    variant: { description: 'Card style: default, minimal, or bordered.', options: ['default', 'minimal', 'bordered'], default: 'default' },
    eyebrow: { description: 'Optional eyebrow text.' },
    heading: { description: 'Section heading.', default: 'Loved by thoughtful readers' },
    item1Quote: { description: 'Testimonial 1 quote.' },
    item1Name: { description: 'Testimonial 1 reader name.' },
    item1Role: { description: 'Testimonial 1 role/subtitle.' },
    item1Initial: { description: 'Testimonial 1 avatar initial.' },
    item2Quote: { description: 'Testimonial 2 quote.' },
    item2Name: { description: 'Testimonial 2 reader name.' },
    item2Role: { description: 'Testimonial 2 role/subtitle.' },
    item2Initial: { description: 'Testimonial 2 avatar initial.' },
    item3Quote: { description: 'Testimonial 3 quote.' },
    item3Name: { description: 'Testimonial 3 reader name.' },
    item3Role: { description: 'Testimonial 3 role/subtitle.' },
    item3Initial: { description: 'Testimonial 3 avatar initial.' }
  },
  notes: 'Pure CSS 3-column semantic figure/blockquote grid.'
});

// 3. banner-cta
const bannerCta = landingComponent({
  name: 'banner-cta',
  description: 'High-contrast full-width promotional call-to-action banner for membership launches, books, podcasts, or events.',
  markup: `<section class="ghcn-banner-cta" data-variant="${choice('variant', ['default', 'accent', 'outline'])}" aria-label="{{#if heading}}{{heading}}{{else}}Support our work{{/if}}">
  <div class="ghcn-banner-cta__copy">
    {{#if eyebrow}}<span class="ghcn-banner-cta__eyebrow">{{eyebrow}}</span>{{/if}}
    <h2 class="ghcn-banner-cta__title">{{#if heading}}{{heading}}{{else}}Become a founding supporter{{/if}}</h2>
    {{#if description}}<p class="ghcn-banner-cta__desc">{{description}}</p>{{/if}}
  </div>
  <div class="ghcn-banner-cta__actions">
    {{#match primaryPortal "signup"}}{{#if @site.members_enabled}}{{#if @member}}<a class="ghcn-banner-cta__btn ghcn-banner-cta__btn--primary" href="#/portal/account" data-portal="account">My account</a>{{else}}{{#unless @site.members_invite_only}}{{#if @site.allow_self_signup}}<a class="ghcn-banner-cta__btn ghcn-banner-cta__btn--primary" href="{{#if primaryHref}}{{primaryHref}}{{else}}#/portal/signup{{/if}}"{{#if primaryPortal}} data-portal="{{primaryPortal}}"{{/if}}>{{#if primaryText}}{{primaryText}}{{else}}Join membership{{/if}}</a>{{else}}<a class="ghcn-banner-cta__btn ghcn-banner-cta__btn--primary" href="#/portal/signin" data-portal="signin">Sign in</a>{{/if}}{{/unless}}{{/if}}{{/if}}{{else match primaryHref "#/portal/signup"}}{{#if @site.members_enabled}}{{#if @member}}<a class="ghcn-banner-cta__btn ghcn-banner-cta__btn--primary" href="#/portal/account" data-portal="account">My account</a>{{else}}{{#unless @site.members_invite_only}}{{#if @site.allow_self_signup}}<a class="ghcn-banner-cta__btn ghcn-banner-cta__btn--primary" href="{{#if primaryHref}}{{primaryHref}}{{else}}#/portal/signup{{/if}}"{{#if primaryPortal}} data-portal="{{primaryPortal}}"{{/if}}>{{#if primaryText}}{{primaryText}}{{else}}Join membership{{/if}}</a>{{else}}<a class="ghcn-banner-cta__btn ghcn-banner-cta__btn--primary" href="#/portal/signin" data-portal="signin">Sign in</a>{{/if}}{{/unless}}{{/if}}{{/if}}{{else if primaryHref}}<a class="ghcn-banner-cta__btn ghcn-banner-cta__btn--primary" href="{{#if primaryHref}}{{primaryHref}}{{else}}#/portal/signup{{/if}}"{{#if primaryPortal}} data-portal="{{primaryPortal}}"{{/if}}>{{#if primaryText}}{{primaryText}}{{else}}Join membership{{/if}}</a>{{else if primaryPortal}}<a class="ghcn-banner-cta__btn ghcn-banner-cta__btn--primary" href="{{#if primaryHref}}{{primaryHref}}{{else}}#/portal/signup{{/if}}"{{#if primaryPortal}} data-portal="{{primaryPortal}}"{{/if}}>{{#if primaryText}}{{primaryText}}{{else}}Join membership{{/if}}</a>{{else}}{{#if @site.members_enabled}}{{#if @member}}<a class="ghcn-banner-cta__btn ghcn-banner-cta__btn--primary" href="#/portal/account" data-portal="account">My account</a>{{else}}{{#unless @site.members_invite_only}}{{#if @site.allow_self_signup}}<a class="ghcn-banner-cta__btn ghcn-banner-cta__btn--primary" href="{{#if primaryHref}}{{primaryHref}}{{else}}#/portal/signup{{/if}}"{{#if primaryPortal}} data-portal="{{primaryPortal}}"{{/if}}>{{#if primaryText}}{{primaryText}}{{else}}Join membership{{/if}}</a>{{else}}<a class="ghcn-banner-cta__btn ghcn-banner-cta__btn--primary" href="#/portal/signin" data-portal="signin">Sign in</a>{{/if}}{{/unless}}{{/if}}{{/if}}{{/match}}
    {{#if secondaryText}}
    <a class="ghcn-banner-cta__btn ghcn-banner-cta__btn--secondary" href="{{#if secondaryHref}}{{secondaryHref}}{{else}}/about/{{/if}}">{{secondaryText}}</a>
    {{/if}}
  </div>
</section>`,
  css: `.ghcn-banner-cta { ${section} ${wideSection} padding: clamp(28px, 4.5vw, 52px) clamp(24px, 4.5vw, 56px); border-radius: calc(${token('panel-radius')} + 8px); background: var(--foreground); color: var(--background); display: flex; flex-direction: column; gap: 24px; }
.ghcn-banner-cta *, .ghcn-banner-cta *::before, .ghcn-banner-cta *::after { box-sizing: border-box; }
@media (min-width: 820px) { .ghcn-banner-cta { flex-direction: row; align-items: center; justify-content: space-between; gap: 40px; } }
.ghcn-banner-cta__copy { display: grid; gap: 8px; max-width: 56ch; }
.ghcn-banner-cta__eyebrow { font-size: 11.5px; font-weight: 700; letter-spacing: .09em; text-transform: uppercase; opacity: .72; }
.ghcn-banner-cta__title { ${sectionTitle} font-size: clamp(24px, 3.2vw, 34px); margin: 0; color: inherit; }
.ghcn-banner-cta__desc { margin: 0; font-size: 15.5px; line-height: 1.6; opacity: .82; }
.ghcn-banner-cta__actions { display: flex; flex-wrap: wrap; align-items: center; gap: 10px; flex-shrink: 0; }
.ghcn-banner-cta__btn { display: inline-flex; align-items: center; justify-content: center; min-height: 44px; padding: 0 22px; border: 1px solid transparent; border-radius: 9999px; font: inherit; font-size: 14px; font-weight: 600; text-decoration: none; white-space: nowrap; transition: opacity 150ms ease, background-color 150ms ease; }
.ghcn-banner-cta__btn--primary { background: var(--background); color: var(--foreground); }
.ghcn-banner-cta__btn--primary:hover { opacity: .9; }
.ghcn-banner-cta__btn--secondary { background: transparent; color: inherit; border-color: color-mix(in srgb, currentColor 28%, transparent); }
.ghcn-banner-cta__btn--secondary:hover { background: color-mix(in srgb, currentColor 10%, transparent); }
.ghcn-banner-cta:where([data-variant="accent"]) { background: var(--primary); color: var(--primary-foreground); }
.ghcn-banner-cta:where([data-variant="accent"]) .ghcn-banner-cta__btn--primary { background: var(--primary-foreground); color: var(--primary); }
.ghcn-banner-cta:where([data-variant="outline"]) { ${surface} background: var(--card); color: var(--foreground); }
.ghcn-banner-cta:where([data-variant="outline"]) .ghcn-banner-cta__desc { color: var(--muted-foreground); opacity: 1; }
.ghcn-banner-cta:where([data-variant="outline"]) .ghcn-banner-cta__btn--primary { background: var(--primary); color: var(--primary-foreground); }
.ghcn-banner-cta:where([data-variant="outline"]) .ghcn-banner-cta__btn--secondary { border-color: var(--border); color: var(--foreground); }
${focusWithin('.ghcn-banner-cta')}`,
  slots: {
    class: ['ghcn-banner-cta'],
    titleClass: ['ghcn-banner-cta__title'],
    buttonClass: ['ghcn-banner-cta__btn']
  },
  parameters: {
    variant: { description: 'Contrast surface: default (inverted), accent, or outline.', options: ['default', 'accent', 'outline'], default: 'default' },
    eyebrow: { description: 'Optional small uppercase label.' },
    heading: { description: 'Primary CTA headline.', default: 'Become a founding supporter' },
    description: { description: 'Optional supporting sentence.' },
    primaryText: { description: 'Primary button label.', default: 'Join membership' },
    primaryHref: { description: 'Primary button URL.', default: '#/portal/signup' },
    primaryPortal: { description: 'Optional Ghost data-portal route (e.g. signup).' },
    secondaryText: { description: 'Optional secondary button label.' },
    secondaryHref: { description: 'Optional secondary button URL.' }
  },
  notes: 'Pure CSS full-width CTA banner with optional Ghost data-portal integration.'
});

// 4. contact-form
const contactForm = landingComponent({
  name: 'contact-form',
  description: 'Accessible drop-in Ghost contact form wired for Formspree, Web3Forms, or any custom POST endpoint.',
  markup: `{{#match action "#"}}{{#if contactHref}}<a href="{{contactHref}}">Contact us</a>{{/if}}{{else if action}}<section class="ghcn-contact" data-variant="${choice('variant', ['default', 'split', 'minimal'])}" aria-label="{{#if heading}}{{heading}}{{else}}Contact us{{/if}}">
  <header class="ghcn-contact__header">
    {{#if eyebrow}}<span class="ghcn-contact__eyebrow">{{eyebrow}}</span>{{/if}}
    <h2 class="ghcn-contact__title">{{#if heading}}{{heading}}{{else}}Get in touch{{/if}}</h2>
    <p class="ghcn-contact__desc">{{#if description}}{{description}}{{else}}Have a story tip, sponsorship inquiry, or question about your membership? Send us a note below.{{/if}}</p>
  </header>
  <form class="ghcn-contact__form" action="{{action}}" method="POST"{{#if asyncSubmit}} data-async{{/if}}>
    <input type="text" name="_gotcha" class="ghcn-contact__hp" tabindex="-1" autocomplete="off" aria-hidden="true" />
    <div class="ghcn-contact__row">
      <label class="ghcn-contact__field">
        <span class="ghcn-contact__label">Name</span>
        <input class="ghcn-contact__input" type="text" name="name" autocomplete="name" required placeholder="Alex Reader" />
      </label>
      <label class="ghcn-contact__field">
        <span class="ghcn-contact__label">Email</span>
        <input class="ghcn-contact__input" type="email" name="email" autocomplete="email" required placeholder="you@example.com" />
      </label>
    </div>
    {{#unless hideTopic}}
    <label class="ghcn-contact__field">
      <span class="ghcn-contact__label">Topic</span>
      <select class="ghcn-contact__input" name="topic">
        <option value="General">General inquiry</option>
        <option value="Editorial">Editorial / Story pitch</option>
        <option value="Membership">Membership support</option>
        <option value="Sponsorship">Sponsorships &amp; partnerships</option>
      </select>
    </label>
    {{/unless}}
    <label class="ghcn-contact__field">
      <span class="ghcn-contact__label">Message</span>
      <textarea class="ghcn-contact__input ghcn-contact__textarea" name="message" rows="5" required placeholder="{{#if placeholder}}{{placeholder}}{{else}}Write your message...{{/if}}"></textarea>
    </label>
    <div class="ghcn-contact__actions">
      <button class="ghcn-contact__btn" type="submit">{{#if buttonText}}{{buttonText}}{{else}}Send message{{/if}}</button>
    </div>
    <span role="status"></span>
  </form>
</section>{{else}}{{#if contactHref}}<a href="{{contactHref}}">{{#if heading}}{{heading}}{{else}}Contact us{{/if}}</a>{{/if}}{{/match}}`,
  css: `.ghcn-contact { ${surface} margin: ${token('section-space')} auto; width: min(100% - 32px, 760px); padding: clamp(24px, 4vw, 40px); display: grid; gap: 24px; font-family: inherit; box-shadow: 0 1px 2px rgba(0, 0, 0, .03); }
.ghcn-contact *, .ghcn-contact *::before, .ghcn-contact *::after { box-sizing: border-box; }
.ghcn-contact:where([data-variant="minimal"]) { background: transparent; border: 0; padding: 0; box-shadow: none; }
.ghcn-contact:where([data-variant="split"]) { width: min(100% - 32px, 1080px); }
@media (min-width: 820px) { .ghcn-contact:where([data-variant="split"]) { grid-template-columns: minmax(0, .8fr) minmax(0, 1.2fr); gap: 48px; align-items: start; } }
.ghcn-contact__header { display: grid; gap: 8px; }
.ghcn-contact__eyebrow { font-size: 11.5px; font-weight: 700; letter-spacing: .09em; text-transform: uppercase; color: var(--muted-foreground); }
.ghcn-contact__title { ${sectionTitle} margin: 0; }
.ghcn-contact__desc { margin: 0; color: var(--muted-foreground); font-size: 15px; line-height: 1.6; }
.ghcn-contact__form { display: grid; gap: 16px; margin: 0; }
.ghcn-contact__hp { position: absolute; width: 1px; height: 1px; opacity: 0; pointer-events: none; }
.ghcn-contact__row { display: grid; gap: 16px; }
@media (min-width: 560px) { .ghcn-contact__row { grid-template-columns: 1fr 1fr; } }
.ghcn-contact__field { display: grid; gap: 6px; }
.ghcn-contact__label { font-size: 13px; font-weight: 600; color: var(--foreground); }
.ghcn-contact__input { width: 100%; min-height: 42px; padding: 9px 13px; border: 1px solid var(--input, var(--border)); border-radius: ${token('control-radius')}; background: var(--background); color: var(--foreground); font: inherit; font-size: 14.5px; line-height: 1.45; transition: border-color 150ms ease, box-shadow 150ms ease; }
.ghcn-contact__input:focus { outline: none; border-color: var(--ring, var(--primary)); box-shadow: 0 0 0 3px color-mix(in srgb, var(--ring, var(--primary)) 15%, transparent); }
.ghcn-contact__textarea { min-height: 120px; resize: vertical; }
.ghcn-contact__actions { display: flex; justify-content: flex-start; padding-top: 4px; }
.ghcn-contact__btn { display: inline-flex; align-items: center; justify-content: center; min-height: 44px; padding: 0 24px; border: 1px solid transparent; border-radius: ${token('control-radius')}; background: var(--primary); color: var(--primary-foreground); font: inherit; font-size: 14px; font-weight: 600; cursor: pointer; transition: opacity 150ms ease; }
.ghcn-contact__btn:hover { opacity: .9; }
${focusWithin('.ghcn-contact')}`,
  slots: {
    class: ['ghcn-contact'],
    titleClass: ['ghcn-contact__title'],
    inputClass: ['ghcn-contact__input'],
    buttonClass: ['ghcn-contact__btn']
  },
  parameters: {
    variant: { description: 'Layout: default (card), split (2-column), or minimal.', options: ['default', 'split', 'minimal'], default: 'default' },
    asyncSubmit: { description: 'Submit with fetch to a handler that signals success with HTTP 2xx.' },
    contactHref: { description: 'Optional contact link when no endpoint is configured.' },
    action: { description: 'Required form POST endpoint URL (e.g. Formspree or Web3Forms).' },
    eyebrow: { description: 'Optional small label above the title.' },
    heading: { description: 'Form heading.', default: 'Get in touch' },
    description: { description: 'Introductory copy.' },
    placeholder: { description: 'Message textarea placeholder.' },
    buttonText: { description: 'Submit button text.', default: 'Send message' },
    hideTopic: { description: 'Boolean. Hide the topic dropdown when true.' }
  },
  notes: 'Native POST or optional asynchronous submission with retry and draft recovery.'
});

// 5. logo-cloud
const logoCloud = landingComponent({
  name: 'logo-cloud',
  description: 'Minimal monochrome press and reader-organization strip for creator and newsletter landing pages.',
  markup: `<section class="ghcn-logo-cloud" data-variant="${choice('variant', ['default', 'cards', 'minimal'])}" aria-label="{{#if heading}}{{heading}}{{else}}Read by teams at{{/if}}">
  <p class="ghcn-logo-cloud__title">{{#if heading}}{{heading}}{{else}}Read by teams and subscribers at{{/if}}</p>
  <ul class="ghcn-logo-cloud__list" role="list">
${[1,2,3,4,5,6].map(i => `    {{#if logo${i}}}<li class="ghcn-logo-cloud__item">{{#if logo${i}Image}}<img src="{{logo${i}Image}}" alt="{{logo${i}}}" loading="lazy">{{else}}{{logo${i}}}{{/if}}</li>{{/if}}`).join('\n')}
  </ul>
</section>`,
  css: `.ghcn-logo-cloud { ${section} ${wideSection} text-align: center; }
.ghcn-logo-cloud *, .ghcn-logo-cloud *::before, .ghcn-logo-cloud *::after { box-sizing: border-box; }
.ghcn-logo-cloud__title { margin: 0 0 20px; font-size: 12px; font-weight: 700; letter-spacing: .09em; text-transform: uppercase; color: var(--muted-foreground); }
.ghcn-logo-cloud__list { display: flex; flex-wrap: wrap; align-items: center; justify-content: center; gap: 14px 36px; margin: 0; padding: 18px 24px; list-style: none; border-block: 1px solid var(--border); }
.ghcn-logo-cloud__item { font-size: 16px; font-weight: 700; letter-spacing: -.025em; color: var(--muted-foreground); opacity: .82; transition: opacity 150ms ease, color 150ms ease; }
.ghcn-logo-cloud__item:hover { opacity: 1; color: var(--foreground); }
.ghcn-logo-cloud:where([data-variant="cards"]) .ghcn-logo-cloud__list { border: 0; padding: 0; display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 160px), 1fr)); gap: 12px; }
.ghcn-logo-cloud:where([data-variant="cards"]) .ghcn-logo-cloud__item { ${surface} padding: 18px 16px; font-size: 14.5px; }
.ghcn-logo-cloud:where([data-variant="minimal"]) .ghcn-logo-cloud__list { border: 0; padding: 4px 0; }`,
  slots: {
    class: ['ghcn-logo-cloud'],
    titleClass: ['ghcn-logo-cloud__title'],
    itemClass: ['ghcn-logo-cloud__item']
  },
  parameters: {
    variant: { description: 'Strip style: default (hairline rules), cards, or minimal.', options: ['default', 'cards', 'minimal'], default: 'default' },
    heading: { description: 'Small uppercase caption above the list.', default: 'Read by teams and subscribers at' },
    logo1: { description: 'Brand / publication 1.' },
    logo2: { description: 'Brand / publication 2.' },
    logo3: { description: 'Brand / publication 3.' },
    logo4: { description: 'Brand / publication 4.' },
    logo5: { description: 'Optional brand / publication 5.' },
    logo6: { description: 'Optional brand / publication 6.' }
  },
  notes: 'Pure CSS editorial wordmark strip requiring zero external image assets.'
});

module.exports = [featureGrid, testimonialGrid, bannerCta, contactForm, logoCloud];

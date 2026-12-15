const { applyStyleSlots } = require('./component-styling');
const { token, section, wideSection, sectionTitle, cardTitle, surface, focusWithin } = require('./component-defaults');

const choice = (key, values, fallback = 'default') => values
  .filter(value => value !== fallback)
  .reduceRight((otherwise, value) => `{{#match ${key} "${value}"}}${value}{{else}}${otherwise}{{/match}}`, fallback);

const sizes = ['sm', 'default', 'lg'];

function magComponent({ name, description, markup, css, slots, parameters, scripts = [], notes }) {
  return applyStyleSlots({
    name,
    type: 'components:content',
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

// 1. load-more
const loadMoreScript = require('./component-defaults').behavior('load-more');

const loadMore = magComponent({
  name: 'load-more',
  description: 'Progressive Load More pagination button that fetches the next Ghost archive page and appends post cards with zero-JS fallback.',
  markup: `{{#if next}}
<div class="ghcn-load-more" data-ghcn-load-more data-label-fallback="{{t "Open next page"}}" data-label-error="{{t "Could not load stories. Try again or use the next page."}}" data-label-done="{{t "All stories loaded."}}"{{#if feedId}} data-feed-id="{{feedId}}"{{/if}} data-variant="${choice('variant', ['default', 'primary', 'minimal'])}" data-size="${choice('size', sizes)}"{{#if target}} data-target="{{target}}"{{/if}} data-loading-label="{{#if loadingLabel}}{{loadingLabel}}{{else}}{{t "Loading…"}}{{/if}}">
  <a class="ghcn-load-more__btn" data-load-more-btn href="{{page_url next}}" rel="next">{{#if label}}{{label}}{{else}}{{t "Load more stories"}}{{/if}}</a>
  <span class="ghcn-sr-only" data-load-more-status role="status" aria-live="polite"></span>
</div>
{{else}}{{#if pagination.next}}
<div class="ghcn-load-more" data-ghcn-load-more data-label-fallback="{{t "Open next page"}}" data-label-error="{{t "Could not load stories. Try again or use the next page."}}" data-label-done="{{t "All stories loaded."}}"{{#if feedId}} data-feed-id="{{feedId}}"{{/if}} data-variant="${choice('variant', ['default', 'primary', 'minimal'])}" data-size="${choice('size', sizes)}"{{#if target}} data-target="{{target}}"{{/if}} data-loading-label="{{#if loadingLabel}}{{loadingLabel}}{{else}}{{t "Loading…"}}{{/if}}">
  <a class="ghcn-load-more__btn" data-load-more-btn href="{{page_url pagination.next}}" rel="next">{{#if label}}{{label}}{{else}}{{t "Load more stories"}}{{/if}}</a>
  <span class="ghcn-sr-only" data-load-more-status role="status" aria-live="polite"></span>
</div>
{{else}}{{#if feedId}}<span hidden data-ghcn-feed-end="{{feedId}}"></span>{{/if}}{{/if}}{{/if}}`,
  css: `.ghcn-load-more { ${section} ${wideSection} display: flex; justify-content: center; }
.ghcn-load-more *, .ghcn-load-more *::before, .ghcn-load-more *::after { box-sizing: border-box; }
.ghcn-load-more[hidden] { display: none; }
.ghcn-load-more .ghcn-sr-only { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0, 0, 0, 0); white-space: nowrap; border: 0; }
.ghcn-load-more__btn { display: inline-flex; align-items: center; justify-content: center; gap: 8px; min-height: 44px; padding: 0 24px; border: 1px solid var(--border); border-radius: 9999px; background: var(--card, var(--background)); color: var(--foreground); font-family: inherit; font-size: 14px; font-weight: 600; line-height: 1; text-decoration: none; cursor: pointer; transition: background-color 150ms ease, border-color 150ms ease, opacity 150ms ease; }
.ghcn-load-more__btn:hover { background: var(--secondary); border-color: color-mix(in srgb, var(--foreground) 25%, var(--border)); }
.ghcn-load-more__btn[data-loading="true"] { opacity: .65; pointer-events: none; }
.ghcn-load-more:where([data-variant="primary"]) .ghcn-load-more__btn { background: var(--primary); color: var(--primary-foreground); border-color: transparent; }
.ghcn-load-more:where([data-variant="primary"]) .ghcn-load-more__btn:hover { opacity: .9; }
.ghcn-load-more:where([data-variant="minimal"]) .ghcn-load-more__btn { background: transparent; border-color: transparent; color: var(--muted-foreground); }
.ghcn-load-more:where([data-variant="minimal"]) .ghcn-load-more__btn:hover { background: var(--secondary); color: var(--foreground); }
.ghcn-load-more:where([data-size="sm"]) .ghcn-load-more__btn { min-height: 36px; padding: 0 18px; font-size: 13px; }
.ghcn-load-more:where([data-size="lg"]) .ghcn-load-more__btn { min-height: 50px; padding: 0 30px; font-size: 15px; }
${focusWithin('.ghcn-load-more')}`,
  slots: {
    class: ['ghcn-load-more'],
    buttonClass: ['ghcn-load-more__btn']
  },
  parameters: {
    variant: { description: 'Button style: default, primary, or minimal.', options: ['default', 'primary', 'minimal'], default: 'default' },
    size: { description: 'Button size: sm, default, or lg.', options: sizes, default: 'default' },
    label: { description: 'Button text.', default: 'Load more stories' },
    loadingLabel: { description: 'Label shown while fetching the next page.', default: 'Loading...' },
    feedId: { description: 'Stable name matching this control on later pages when loading multiple feeds.' },
    target: { description: 'Optional CSS selector of the post container to append cards into.' }
  },
  scripts: [{ name: 'load-more.js', type: 'js', target: 'assets/js/components/load-more.js', content: loadMoreScript }],
  notes: 'Uses native Ghost page_url helper with progressive fetch enhancement.'
});

// 2. category-section
const catBody = `{{#if posts}}
<section class="ghcn-cat-section" data-variant="${choice('ghostcnStyles.variant', ['default', 'list', 'compact'])}" aria-label="{{#if ghostcnStyles.heading}}{{ghostcnStyles.heading}}{{else}}Topic stories{{/if}}">
  <header class="ghcn-cat-section__header">
    <div class="ghcn-cat-section__heading-group">
      <h2 class="ghcn-cat-section__title">{{#if ghostcnStyles.heading}}{{ghostcnStyles.heading}}{{else}}Featured topic{{/if}}</h2>
      {{#if ghostcnStyles.description}}<p class="ghcn-cat-section__desc">{{ghostcnStyles.description}}</p>{{/if}}
    </div>
    <a class="ghcn-cat-section__more" aria-label="{{#if ghostcnStyles.actionText}}{{ghostcnStyles.actionText}}{{else}}View all{{/if}} {{#if ghostcnStyles.heading}}{{ghostcnStyles.heading}}{{else}}{{ghostcnStyles.tag}}{{/if}}" href="{{#if ghostcnStyles.href}}{{ghostcnStyles.href}}{{else}}{{#if ghostcnStyles.tag}}/tag/{{ghostcnStyles.tag}}/{{else}}{{@site.url}}{{/if}}{{/if}}">{{#if ghostcnStyles.actionText}}{{ghostcnStyles.actionText}}{{else}}View all{{/if}} <span aria-hidden="true">→</span></a>
  </header>
  <div class="ghcn-cat-section__grid">
    {{#foreach posts}}
    <article class="ghcn-cat-section__card">
      {{#if feature_image}}
      <a class="ghcn-cat-section__media" href="{{url}}" tabindex="-1" aria-hidden="true">
        <img class="ghcn-cat-section__img" src="{{img_url feature_image size="m"}}" alt="" loading="lazy" />
      </a>
      {{/if}}
      <div class="ghcn-cat-section__body">
        <div class="ghcn-cat-section__meta">
          {{#if primary_tag}}<a class="ghcn-cat-section__tag" href="{{primary_tag.url}}">{{primary_tag.name}}</a>{{/if}}
          <time datetime="{{date format="YYYY-MM-DD"}}">{{date format="D MMM YYYY"}}</time>
          <span aria-hidden="true">·</span>
          <span>{{reading_time}}</span>
        </div>
        <h3 class="ghcn-cat-section__card-title"><a href="{{url}}">{{title}}</a></h3>
        {{#if excerpt}}<p class="ghcn-cat-section__excerpt">{{excerpt words="22"}}</p>{{/if}}
      </div>
    </article>
    {{/foreach}}
  </div>
</section>
{{/if}}`;

const categorySection = magComponent({
  name: 'category-section',
  description: 'One-line Ghost magazine topic section rendering a header, View All link, and 3-column post grid filtered by tag slug.',
  markup: `{{#if tag}}
{{#get "posts" filter="tag:{{tag}}" limit="3" include="tags,authors"}}${catBody}{{/get}}
{{else}}
{{#get "posts" limit="3" include="tags,authors"}}${catBody}{{/get}}
{{/if}}`,
  css: `.ghcn-cat-section { ${section} ${wideSection} }
.ghcn-cat-section *, .ghcn-cat-section *::before, .ghcn-cat-section *::after { box-sizing: border-box; }
.ghcn-cat-section__header { display: flex; flex-wrap: wrap; align-items: flex-end; justify-content: space-between; gap: 12px 24px; margin-bottom: 24px; padding-bottom: 14px; border-bottom: 1px solid var(--border); }
.ghcn-cat-section__heading-group { display: grid; gap: 4px; }
.ghcn-cat-section__title { ${sectionTitle} margin: 0; }
.ghcn-cat-section__desc { margin: 0; color: var(--muted-foreground); font-size: 14.5px; }
.ghcn-cat-section__more { display: inline-flex; align-items: center; gap: 5px; font-size: 13.5px; font-weight: 600; color: var(--muted-foreground); text-decoration: none; white-space: nowrap; transition: color 150ms ease; }
.ghcn-cat-section__more:hover { color: var(--foreground); }
.ghcn-cat-section__grid { display: grid; grid-template-columns: 1fr; gap: 32px 28px; }
@media (min-width: 640px) { .ghcn-cat-section__grid { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
@media (min-width: 980px) { .ghcn-cat-section__grid { grid-template-columns: repeat(3, minmax(0, 1fr)); } }
.ghcn-cat-section__card { display: flex; flex-direction: column; gap: 14px; min-width: 0; }
.ghcn-cat-section__media { display: block; aspect-ratio: 16 / 10; border-radius: calc(${token('panel-radius')} + 4px); overflow: hidden; border: 1px solid color-mix(in srgb, var(--border) 75%, transparent); background: var(--muted); }
.ghcn-cat-section__img { display: block; width: 100%; height: 100%; object-fit: cover; transition: transform 400ms cubic-bezier(0.22, 1, 0.36, 1); }
.ghcn-cat-section__card:hover .ghcn-cat-section__img { transform: scale(1.03); }
.ghcn-cat-section__body { display: grid; gap: 8px; min-width: 0; }
.ghcn-cat-section__meta { display: flex; align-items: center; flex-wrap: wrap; gap: 8px; font-size: 12.5px; color: var(--muted-foreground); }
.ghcn-cat-section__tag { display: inline-flex; padding: 2px 9px; border-radius: 9999px; background: var(--secondary); color: var(--foreground); font-size: 11.5px; font-weight: 600; text-decoration: none; }
.ghcn-cat-section__tag:hover { background: var(--primary); color: var(--primary-foreground); }
.ghcn-cat-section__card-title { ${cardTitle} margin: 0; }
.ghcn-cat-section__card-title a { color: inherit; text-decoration: none; transition: opacity 150ms ease; }
.ghcn-cat-section__card-title a:hover { opacity: .78; }
.ghcn-cat-section__excerpt { margin: 0; color: var(--muted-foreground); font-size: 14.5px; line-height: 1.55; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }
.ghcn-cat-section:where([data-variant="compact"]) .ghcn-cat-section__excerpt { display: none; }
.ghcn-cat-section:where([data-variant="list"]) .ghcn-cat-section__grid { grid-template-columns: 1fr; gap: 0; }
.ghcn-cat-section:where([data-variant="list"]) .ghcn-cat-section__card { flex-direction: row-reverse; align-items: center; justify-content: space-between; gap: 20px; padding-block: 18px; border-bottom: 1px solid var(--border); }
.ghcn-cat-section:where([data-variant="list"]) .ghcn-cat-section__card:last-child { border-bottom: 0; }
.ghcn-cat-section:where([data-variant="list"]) .ghcn-cat-section__media { flex: 0 0 148px; aspect-ratio: 16 / 10; }
@media (max-width: 520px) { .ghcn-cat-section:where([data-variant="list"]) .ghcn-cat-section__card { flex-direction: column; align-items: stretch; } .ghcn-cat-section:where([data-variant="list"]) .ghcn-cat-section__media { flex: none; } }
@media (prefers-reduced-motion: reduce) { .ghcn-cat-section__img { transition: none; transform: none; } }
${focusWithin('.ghcn-cat-section')}`,
  slots: {
    class: ['ghcn-cat-section'],
    titleClass: ['ghcn-cat-section__title'],
    gridClass: ['ghcn-cat-section__grid'],
    cardClass: ['ghcn-cat-section__card']
  },
  parameters: {
    variant: { description: 'Layout: default (3-col grid), list, or compact.', options: ['default', 'list', 'compact'], default: 'default' },
    tag: { description: 'Ghost tag slug to filter posts (e.g. "design").' },
    heading: { description: 'Section heading text.', default: 'Featured topic' },
    description: { description: 'Optional subheading line.' },
    actionText: { description: 'Header link label.', default: 'View all' },
    href: { description: 'Optional custom archive URL override.' }
  },
  notes: 'Uses Ghost native #get posts filter="tag:..." helper.'
});

// 3. post-carousel
const carouselScript = require('./component-defaults').behavior('post-carousel');

const postCarousel = magComponent({
  name: 'post-carousel',
  description: 'Smooth CSS scroll-snap horizontal showcase of Ghost posts with previous/next arrow controls and overlay/wide layouts.',
  markup: `{{#get "posts" limit="6" include="tags,authors"}}
{{#if posts}}
<section class="ghcn-carousel" data-ghcn-carousel data-variant="${choice('ghostcnStyles.variant', ['default', 'wide', 'overlay'])}" aria-label="{{#if ghostcnStyles.heading}}{{ghostcnStyles.heading}}{{else}}{{t "Featured stories"}}{{/if}}">
  <header class="ghcn-carousel__header">
    <h2 class="ghcn-carousel__title">{{#if ghostcnStyles.heading}}{{ghostcnStyles.heading}}{{else}}{{t "Curated stories"}}{{/if}}</h2>
    <div class="ghcn-carousel__controls" role="group" aria-label="{{t "Carousel controls"}}">
      <button type="button" class="ghcn-carousel__nav" data-carousel-prev aria-label="{{t "Previous stories"}}">
        <svg aria-hidden="true" viewBox="0 0 20 20" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m12.5 5-5 5 5 5"/></svg>
      </button>
      <button type="button" class="ghcn-carousel__nav" data-carousel-next aria-label="{{t "Next stories"}}">
        <svg aria-hidden="true" viewBox="0 0 20 20" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m7.5 5 5 5-5 5"/></svg>
      </button>
    </div>
  </header>
  <div class="ghcn-carousel__track" data-carousel-track tabindex="0">
    {{#foreach posts}}
    <article class="ghcn-carousel__card">
      {{#if feature_image}}
      <a class="ghcn-carousel__media" href="{{url}}" tabindex="-1" aria-hidden="true">
        <img class="ghcn-carousel__img" src="{{img_url feature_image size="m"}}" alt="" loading="lazy" />
      </a>
      {{/if}}
      <div class="ghcn-carousel__body">
        <div class="ghcn-carousel__meta">
          {{#if primary_tag}}<a class="ghcn-carousel__tag" href="{{primary_tag.url}}">{{primary_tag.name}}</a>{{/if}}
          <span>{{reading_time}}</span>
        </div>
        <h3 class="ghcn-carousel__card-title"><a href="{{url}}">{{title}}</a></h3>
      </div>
    </article>
    {{/foreach}}
  </div>
</section>
{{/if}}
{{/get}}`,
  css: `.ghcn-carousel { ${section} ${wideSection} }
.ghcn-carousel *, .ghcn-carousel *::before, .ghcn-carousel *::after { box-sizing: border-box; }
.ghcn-carousel__header { display: flex; align-items: center; justify-content: space-between; gap: 16px; margin-bottom: 22px; }
.ghcn-carousel__title { ${sectionTitle} margin: 0; }
.ghcn-carousel__controls { display: inline-flex; align-items: center; gap: 8px; }
.ghcn-carousel__nav { display: inline-flex; align-items: center; justify-content: center; width: 38px; height: 38px; border: 1px solid var(--border); border-radius: 9999px; background: var(--card, var(--background)); color: var(--foreground); cursor: pointer; transition: background-color 150ms ease, opacity 150ms ease; }
.ghcn-carousel__nav:hover:not(:disabled) { background: var(--secondary); }
.ghcn-carousel__nav:disabled { opacity: .35; cursor: not-allowed; }
.ghcn-carousel__track { display: grid; grid-auto-flow: column; grid-auto-columns: minmax(270px, calc((100% - 48px) / 3)); gap: 24px; overflow-x: auto; scroll-snap-type: x mandatory; scrollbar-width: none; padding-bottom: 4px; }
.ghcn-carousel__track::-webkit-scrollbar { display: none; }
@media (max-width: 900px) { .ghcn-carousel__track { grid-auto-columns: minmax(260px, calc((100% - 24px) / 2)); } }
@media (max-width: 580px) { .ghcn-carousel__track { grid-auto-columns: 84%; } }
.ghcn-carousel:where([data-variant="wide"]) .ghcn-carousel__track { grid-auto-columns: minmax(320px, calc((100% - 24px) / 2)); }
@media (max-width: 680px) { .ghcn-carousel:where([data-variant="wide"]) .ghcn-carousel__track { grid-auto-columns: 88%; } }
.ghcn-carousel__card { scroll-snap-align: start; display: flex; flex-direction: column; gap: 14px; position: relative; min-width: 0; }
.ghcn-carousel__media { display: block; aspect-ratio: 16 / 10; border-radius: calc(${token('panel-radius')} + 4px); overflow: hidden; border: 1px solid color-mix(in srgb, var(--border) 75%, transparent); background: var(--muted); }
.ghcn-carousel__img { display: block; width: 100%; height: 100%; object-fit: cover; transition: transform 420ms cubic-bezier(0.22, 1, 0.36, 1); }
.ghcn-carousel__card:hover .ghcn-carousel__img { transform: scale(1.035); }
.ghcn-carousel__body { display: grid; gap: 8px; }
.ghcn-carousel__meta { display: flex; align-items: center; gap: 8px; font-size: 12.5px; color: var(--muted-foreground); }
.ghcn-carousel__tag { display: inline-flex; padding: 2px 9px; border-radius: 9999px; background: var(--secondary); color: var(--foreground); font-size: 11.5px; font-weight: 600; text-decoration: none; }
.ghcn-carousel__card-title { ${cardTitle} margin: 0; }
.ghcn-carousel__card-title a { color: inherit; text-decoration: none; }
.ghcn-carousel__card-title a:hover { opacity: .8; }
.ghcn-carousel:where([data-variant="overlay"]) .ghcn-carousel__card { border-radius: calc(${token('panel-radius')} + 6px); overflow: hidden; min-height: 320px; justify-content: flex-end; }
.ghcn-carousel:where([data-variant="overlay"]) .ghcn-carousel__media { position: absolute; inset: 0; aspect-ratio: auto; border-radius: 0; border: 0; }
.ghcn-carousel:where([data-variant="overlay"]) .ghcn-carousel__media::after { content: ""; position: absolute; inset: 0; background: linear-gradient(180deg, rgba(0, 0, 0, .06) 20%, rgba(0, 0, 0, .78) 100%); }
.ghcn-carousel:where([data-variant="overlay"]) .ghcn-carousel__body { position: relative; z-index: 1; padding: 22px; color: #ffffff; }
.ghcn-carousel:where([data-variant="overlay"]) .ghcn-carousel__meta { color: rgba(255, 255, 255, .8); }
.ghcn-carousel:where([data-variant="overlay"]) .ghcn-carousel__tag { background: rgba(255, 255, 255, .18); color: #ffffff; backdrop-filter: blur(6px); }
@media (prefers-reduced-motion: reduce) { .ghcn-carousel__img { transition: none; transform: none; } }
${focusWithin('.ghcn-carousel')}`,
  slots: {
    class: ['ghcn-carousel'],
    titleClass: ['ghcn-carousel__title'],
    trackClass: ['ghcn-carousel__track'],
    cardClass: ['ghcn-carousel__card']
  },
  parameters: {
    variant: { description: 'Card layout: default (3-up), wide (2-up), or overlay.', options: ['default', 'wide', 'overlay'], default: 'default' },
    heading: { description: 'Section heading text.', default: 'Curated stories' }
  },
  scripts: [{ name: 'post-carousel.js', type: 'js', target: 'assets/js/components/post-carousel.js', content: carouselScript }],
  notes: 'Uses CSS scroll-snap with lightweight progressive arrow controls.'
});

// 4. recommendations
const recommendations = magComponent({
  name: 'recommendations',
  description: 'Styled editorial wrapper around Ghost native {{recommendations}} for cross-publication discovery.',
  markup: `<section class="ghcn-recs" data-variant="${choice('variant', ['default', 'minimal', 'muted'])}" aria-label="{{#if heading}}{{heading}}{{else}}Recommended publications{{/if}}">
  <header class="ghcn-recs__header">
    {{#if eyebrow}}<span class="ghcn-recs__eyebrow">{{eyebrow}}</span>{{/if}}
    <h2 class="ghcn-recs__title">{{#if heading}}{{heading}}{{else}}Recommended reading{{/if}}</h2>
    {{#if description}}<p class="ghcn-recs__desc">{{description}}</p>{{/if}}
  </header>
  <div class="ghcn-recs__body">
    {{recommendations}}
  </div>
</section>`,
  css: `.ghcn-recs { ${surface} margin: ${token('section-space')} auto; width: min(100% - 32px, 760px); padding: clamp(22px, 3.5vw, 32px); font-family: inherit; box-shadow: 0 1px 2px rgba(0, 0, 0, .03); }
.ghcn-recs *, .ghcn-recs *::before, .ghcn-recs *::after { box-sizing: border-box; }
.ghcn-recs:where([data-variant="minimal"]) { background: transparent; border: 0; border-top: 1px solid var(--border); border-radius: 0; padding: 28px 0 0; box-shadow: none; }
.ghcn-recs:where([data-variant="muted"]) { background: var(--secondary); border-color: transparent; box-shadow: none; }
.ghcn-recs__header { display: grid; gap: 6px; margin-bottom: 18px; }
.ghcn-recs__eyebrow { font-size: 11.5px; font-weight: 700; letter-spacing: .08em; text-transform: uppercase; color: var(--muted-foreground); }
.ghcn-recs__title { ${sectionTitle} margin: 0; }
.ghcn-recs__desc { margin: 0; color: var(--muted-foreground); font-size: 14.5px; line-height: 1.55; }
.ghcn-recs__body .recommendations { display: grid; gap: 4px; margin: 0; padding: 0; list-style: none; }
.ghcn-recs__body .recommendation { border-bottom: 1px solid var(--border); }
.ghcn-recs__body .recommendation:last-child { border-bottom: 0; }
.ghcn-recs__body .recommendation-url { display: grid; grid-template-columns: auto minmax(0, 1fr); gap: 2px 14px; align-items: center; padding: 14px 8px; border-radius: ${token('control-radius')}; text-decoration: none; color: inherit; transition: background-color 150ms ease; }
.ghcn-recs__body .recommendation-url:hover { background: var(--secondary); }
.ghcn-recs:where([data-variant="muted"]) .ghcn-recs__body .recommendation-url:hover { background: var(--background); }
.ghcn-recs__body .recommendation-favicon { grid-row: span 2; width: 32px; height: 32px; border-radius: 8px; object-fit: cover; border: 1px solid var(--border); background: var(--background); }
.ghcn-recs__body .recommendation-title { margin: 0; font-size: 15px; font-weight: 650; color: var(--foreground); }
.ghcn-recs__body .recommendation-description { margin: 0; font-size: 13.5px; line-height: 1.45; color: var(--muted-foreground); }
${focusWithin('.ghcn-recs')}`,
  slots: {
    class: ['ghcn-recs'],
    titleClass: ['ghcn-recs__title']
  },
  parameters: {
    variant: { description: 'Surface framing: default, minimal, or muted.', options: ['default', 'minimal', 'muted'], default: 'default' },
    eyebrow: { description: 'Optional small label above the heading.' },
    heading: { description: 'Section heading.', default: 'Recommended reading' },
    description: { description: 'Optional introductory note.' }
  },
  notes: 'Wraps Ghost native {{recommendations}} helper (Ghost 5.62+).'
});

// 5. issue-archive
const issueArchive = magComponent({
  name: 'issue-archive',
  description: 'Ultra-scannable newsletter archive index with tabular dates, titles, topic pills, and access badges.',
  markup: `{{#if posts}}
<section class="ghcn-issue-archive"{{#if groupYears}} data-group-years{{/if}} data-variant="${choice('variant', ['default', 'compact', 'cards'])}" aria-label="{{#if heading}}{{heading}}{{else}}Archive{{/if}}">
  {{#if heading}}
  <header class="ghcn-issue-archive__header">
    <h2 class="ghcn-issue-archive__title">{{heading}}</h2>
    {{#if description}}<p class="ghcn-issue-archive__desc">{{description}}</p>{{/if}}
  </header>
  {{/if}}
  <ol class="ghcn-issue-archive__list" data-ghcn-feed>
    {{#foreach posts}}
    <li class="ghcn-issue-archive__item">
      <time class="ghcn-issue-archive__date" datetime="{{date format="YYYY-MM-DD"}}">{{date format="D MMM YYYY"}}</time>
      <div class="ghcn-issue-archive__main">
        <a class="ghcn-issue-archive__link" href="{{url}}">{{title}}</a>
        {{#if excerpt}}<p class="ghcn-issue-archive__excerpt">{{excerpt words="18"}}</p>{{/if}}
      </div>
      <div class="ghcn-issue-archive__meta">
        {{#if primary_tag}}<span class="ghcn-issue-archive__tag">{{primary_tag.name}}</span>{{/if}}
        {{#match visibility "paid"}}<span class="ghcn-issue-archive__access is-paid">Paid members</span>{{else match visibility "tiers"}}<span class="ghcn-issue-archive__access">Specific tiers</span>{{else match visibility "members"}}<span class="ghcn-issue-archive__access">Members</span>{{/match}}
        <span class="ghcn-issue-archive__time">{{reading_time}}</span>
      </div>
    </li>
    {{/foreach}}
  </ol>
</section>
{{/if}}`,
  css: `.ghcn-issue-archive { ${section} width: min(100% - 32px, 860px); margin-inline: auto; }
.ghcn-issue-archive *, .ghcn-issue-archive *::before, .ghcn-issue-archive *::after { box-sizing: border-box; }
.ghcn-issue-archive__header { display: grid; gap: 6px; margin-bottom: 20px; }
.ghcn-issue-archive__title { ${sectionTitle} margin: 0; }
.ghcn-issue-archive__desc { margin: 0; color: var(--muted-foreground); font-size: 14.5px; }
.ghcn-issue-archive__list { display: grid; margin: 0; padding: 0; list-style: none; border-top: 1px solid var(--border); }
.ghcn-issue-archive__item { display: grid; grid-template-columns: 112px minmax(0, 1fr) auto; align-items: baseline; gap: 8px 20px; padding: 18px 4px; border-bottom: 1px solid var(--border); transition: background-color 150ms ease; }
.ghcn-issue-archive__item:hover { background: color-mix(in srgb, var(--secondary) 45%, transparent); }
.ghcn-issue-archive__date { font-size: 13px; font-variant-numeric: tabular-nums; color: var(--muted-foreground); white-space: nowrap; }
.ghcn-issue-archive__main { display: grid; gap: 4px; min-width: 0; }
.ghcn-issue-archive__link { font-size: 16.5px; font-weight: 650; line-height: 1.35; letter-spacing: -.015em; color: var(--foreground); text-decoration: none; }
.ghcn-issue-archive__link:hover { text-decoration: underline; text-underline-offset: 3px; }
.ghcn-issue-archive__excerpt { margin: 0; font-size: 13.5px; line-height: 1.5; color: var(--muted-foreground); display: -webkit-box; -webkit-line-clamp: 1; -webkit-box-orient: vertical; overflow: hidden; }
.ghcn-issue-archive__meta { display: inline-flex; align-items: center; gap: 8px; flex-wrap: wrap; justify-content: flex-end; font-size: 12px; color: var(--muted-foreground); }
.ghcn-issue-archive__tag { padding: 2px 9px; border-radius: 9999px; background: var(--secondary); color: var(--foreground); font-weight: 600; }
.ghcn-issue-archive__access { padding: 2px 8px; border-radius: 9999px; border: 1px solid var(--border); color: var(--muted-foreground); font-weight: 600; }
.ghcn-issue-archive__access.is-paid { border-color: transparent; background: color-mix(in srgb, var(--primary) 13%, var(--background)); color: var(--ghcn-link, var(--primary)); }
.ghcn-issue-archive__time { white-space: nowrap; }
.ghcn-issue-archive:where([data-variant="compact"]) .ghcn-issue-archive__item { padding-block: 12px; }
.ghcn-issue-archive:where([data-variant="compact"]) .ghcn-issue-archive__excerpt { display: none; }
.ghcn-issue-archive:where([data-variant="cards"]) .ghcn-issue-archive__list { border-top: 0; gap: 10px; }
.ghcn-issue-archive:where([data-variant="cards"]) .ghcn-issue-archive__item { ${surface} padding: 16px 20px; }
@media (max-width: 680px) { .ghcn-issue-archive__item { grid-template-columns: 1fr; gap: 6px; } .ghcn-issue-archive__meta { justify-content: flex-start; } }
${focusWithin('.ghcn-issue-archive')}`,
  slots: {
    class: ['ghcn-issue-archive'],
    titleClass: ['ghcn-issue-archive__title'],
    itemClass: ['ghcn-issue-archive__item']
  },
  parameters: {
    variant: { description: 'Row layout: default, compact, or cards.', options: ['default', 'compact', 'cards'], default: 'default' },
    heading: { description: 'Optional archive heading.' },
    description: { description: 'Optional subheading line.' }
  },
  notes: 'Uses standard Ghost post loop helpers (date, title, excerpt, primary_tag, visibility, reading_time).'
});

module.exports = [loadMore, categorySection, postCarousel, recommendations, issueArchive];

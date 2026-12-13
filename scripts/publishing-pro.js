const { applyStyleSlots } = require('./component-styling');
const { token, section, wideSection, sectionTitle, cardTitle, surface, focusWithin } = require('./component-defaults');

const choice = (key, values, fallback = 'default') => values
  .filter(value => value !== fallback)
  .reduceRight((otherwise, value) => `{{#match ${key} "${value}"}}${value}{{else}}${otherwise}{{/match}}`, fallback);

const sizes = ['sm', 'default', 'lg'];

function pubComponent({ name, description, markup, css, slots, parameters, scripts = [], notes }) {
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

// 1. tag-bar
const tagBar = pubComponent({
  name: 'tag-bar',
  description: 'Horizontal snap-scrolling topic bar populated from public Ghost tags for quick category browsing.',
  markup: `{{#get "tags" filter="visibility:public" limit="20" include="count.posts"}}
{{#if tags}}
<nav class="ghcn-tag-bar" data-variant="${choice('ghostcnStyles.variant', ['default', 'outline', 'underline'])}" aria-label="{{#if ghostcnStyles.ariaLabel}}{{ghostcnStyles.ariaLabel}}{{else}}Browse topics{{/if}}">
  <ul class="ghcn-tag-bar__list" role="list">
    {{#unless ghostcnStyles.hideAll}}
    <li class="ghcn-tag-bar__item">
      <a class="ghcn-tag-bar__link ghcn-tag-bar__link--all" href="{{@site.url}}">{{#if ghostcnStyles.allLabel}}{{ghostcnStyles.allLabel}}{{else}}All stories{{/if}}</a>
    </li>
    {{/unless}}
    {{#foreach tags visibility="public"}}
    <li class="ghcn-tag-bar__item">
      <a class="ghcn-tag-bar__link" href="{{url}}">
        <span>{{name}}</span>
        {{#if ghostcnStyles.showCounts}}{{#if count.posts}}<span class="ghcn-tag-bar__count">{{count.posts}}</span>{{/if}}{{/if}}
      </a>
    </li>
    {{/foreach}}
  </ul>
</nav>
{{/if}}
{{/get}}`,
  css: `.ghcn-tag-bar { ${section} ${wideSection} margin-block: 16px; }
.ghcn-tag-bar *, .ghcn-tag-bar *::before, .ghcn-tag-bar *::after { box-sizing: border-box; }
.ghcn-tag-bar__list { display: flex; align-items: center; gap: 8px; margin: 0; padding: 4px 2px; list-style: none; overflow-x: auto; scroll-snap-type: x proximity; scrollbar-width: none; -webkit-overflow-scrolling: touch; }
.ghcn-tag-bar__list::-webkit-scrollbar { display: none; }
.ghcn-tag-bar__item { flex: 0 0 auto; scroll-snap-align: start; }
.ghcn-tag-bar__link { display: inline-flex; align-items: center; gap: 6px; min-height: 34px; padding: 0 14px; border: 1px solid transparent; border-radius: 9999px; background: var(--secondary); color: var(--secondary-foreground); font-size: 13.5px; font-weight: 500; line-height: 1; text-decoration: none; white-space: nowrap; transition: background-color 150ms ease, border-color 150ms ease, color 150ms ease; }
.ghcn-tag-bar__link:hover { background: var(--primary); color: var(--primary-foreground); }
.ghcn-tag-bar__link[aria-current="page"] { background: var(--primary); color: var(--primary-foreground); font-weight: 600; }
.ghcn-tag-bar__link[aria-current="page"]:hover { opacity: .9; }
.ghcn-tag-bar__count { font-size: 11.5px; opacity: .72; font-variant-numeric: tabular-nums; }
.ghcn-tag-bar:where([data-variant="outline"]) .ghcn-tag-bar__link { background: var(--card, var(--background)); border-color: var(--border); color: var(--muted-foreground); }
.ghcn-tag-bar:where([data-variant="outline"]) .ghcn-tag-bar__link:hover { border-color: var(--foreground); color: var(--foreground); background: var(--secondary); }
.ghcn-tag-bar:where([data-variant="outline"]) .ghcn-tag-bar__link[aria-current="page"] { border-color: var(--foreground); background: var(--foreground); color: var(--background); }
.ghcn-tag-bar:where([data-variant="underline"]) .ghcn-tag-bar__list { gap: 4px; padding: 0; border-bottom: 1px solid var(--border); }
.ghcn-tag-bar:where([data-variant="underline"]) .ghcn-tag-bar__link { min-height: 40px; padding: 0 12px; border: 0; border-bottom: 2px solid transparent; border-radius: 0; background: transparent; color: var(--muted-foreground); margin-bottom: -1px; }
.ghcn-tag-bar:where([data-variant="underline"]) .ghcn-tag-bar__link:hover { color: var(--foreground); border-bottom-color: var(--border); background: transparent; }
.ghcn-tag-bar:where([data-variant="underline"]) .ghcn-tag-bar__link[aria-current="page"] { color: var(--foreground); border-bottom-color: var(--primary); background: transparent; }
${focusWithin('.ghcn-tag-bar')}`,
  slots: {
    class: ['ghcn-tag-bar'],
    listClass: ['ghcn-tag-bar__list'],
    linkClass: ['ghcn-tag-bar__link']
  },
  parameters: {
    variant: { description: 'Bar style: default, outline, or underline.', options: ['default', 'outline', 'underline'], default: 'default' },
    allLabel: { description: 'Label for the leading "All stories" link.', default: 'All stories' },
    hideAll: { description: 'Hide the leading "All stories" link when true.' },
    showCounts: { description: 'Display post counts next to each tag when true.' },
    ariaLabel: { description: 'Accessible navigation label.', default: 'Browse topics' }
  },
  notes: 'Uses Ghost native #get tags helper with public visibility filtering.'
});

// 2. series-nav
const seriesNavBody = `{{#if posts}}
<nav class="ghcn-series-nav" data-variant="${choice('ghostcnStyles.variant', ['default', 'outline', 'compact'])}" aria-label="{{#if ghostcnStyles.heading}}{{ghostcnStyles.heading}}{{else}}In this series{{/if}}">
  <header class="ghcn-series-nav__header">
    <span class="ghcn-series-nav__eyebrow">{{#if ghostcnStyles.eyebrow}}{{ghostcnStyles.eyebrow}}{{else}}Series{{/if}}</span>
    <h3 class="ghcn-series-nav__title">{{#if ghostcnStyles.heading}}{{ghostcnStyles.heading}}{{else}}{{#if ../primary_tag}}{{../primary_tag.name}}{{else}}Multi-part guide{{/if}}{{/if}}</h3>
  </header>
  <ol class="ghcn-series-nav__list"{{#if pagination.total}} data-total="{{pagination.total}}"{{/if}}>
    {{#foreach posts}}
    <li class="ghcn-series-nav__item{{#match url ../../url}} is-current{{/match}}">
      <a class="ghcn-series-nav__link" href="{{url}}"{{#match url ../../url}} aria-current="page"{{/match}}>
        <span class="ghcn-series-nav__step" aria-hidden="true"></span>
        <span class="ghcn-series-nav__name">{{title}}</span>
        {{#match url ../../url}}<span class="ghcn-series-nav__current">Reading</span>{{/match}}
      </a>
    </li>
    {{/foreach}}
  </ol>
  {{#if ghostcnStyles.archiveHref}}<a href="{{ghostcnStyles.archiveHref}}">View full series</a>{{/if}}
</nav>
{{/if}}`;

const seriesNav = pubComponent({
  name: 'series-nav',
  description: 'Numbered multi-part series box grouping chronological Ghost posts under a shared tag and highlighting the active installment.',
  markup: `{{#if seriesSlug}}
{{#get "posts" filter="tag:{{seriesSlug}}" order="published_at asc" limit="100"}}${seriesNavBody}{{/get}}
{{else}}{{#if usePrimaryTag}}{{#if primary_tag}}
{{#get "posts" filter="tag:{{primary_tag.slug}}" order="published_at asc" limit="100"}}${seriesNavBody}{{/get}}
{{/if}}{{/if}}{{/if}}`,
  css: `.ghcn-series-nav { ${surface} margin-block: ${token('section-space')}; padding: ${token('panel-padding')}; font-family: inherit; font-size: ${token('text-small')}; line-height: 1.45; box-shadow: 0 1px 2px rgba(0, 0, 0, .03); }
.ghcn-series-nav *, .ghcn-series-nav *::before, .ghcn-series-nav *::after { box-sizing: border-box; }
.ghcn-series-nav:where([data-variant="outline"]) { background: transparent; box-shadow: none; }
.ghcn-series-nav:where([data-variant="compact"]) { padding: 16px 18px; }
.ghcn-series-nav__header { display: grid; gap: 4px; margin-bottom: 14px; padding-bottom: 12px; border-bottom: 1px solid var(--border); }
.ghcn-series-nav__eyebrow { font-size: 11px; font-weight: 700; letter-spacing: .08em; text-transform: uppercase; color: var(--primary); }
.ghcn-series-nav__title { ${cardTitle} margin: 0; font-size: 17px; }
.ghcn-series-nav__list { display: grid; gap: 4px; margin: 0; padding: 0; list-style: none; counter-reset: ghcn-series; }
.ghcn-series-nav__item { counter-increment: ghcn-series; }
.ghcn-series-nav__link { display: flex; align-items: center; gap: 10px; padding: 8px 10px; border-radius: ${token('control-radius')}; color: var(--muted-foreground); text-decoration: none; transition: background-color 150ms ease, color 150ms ease; }
.ghcn-series-nav:where([data-variant="compact"]) .ghcn-series-nav__link { padding: 6px 8px; }
.ghcn-series-nav__link:hover { background: var(--secondary); color: var(--foreground); }
.ghcn-series-nav__step { flex: 0 0 auto; display: inline-flex; align-items: center; justify-content: center; width: 22px; height: 22px; border-radius: 9999px; border: 1px solid var(--border); background: var(--background); color: var(--muted-foreground); font-size: 11.5px; font-weight: 700; font-variant-numeric: tabular-nums; }
.ghcn-series-nav__step::before { content: counter(ghcn-series); }
.ghcn-series-nav__step[data-step]::before { content:attr(data-step); }
.ghcn-series-nav__name { flex: 1 1 auto; min-width: 0; font-weight: 500; }
.ghcn-series-nav__current { flex: 0 0 auto; padding: 2px 8px; border-radius: 9999px; background: color-mix(in srgb, var(--primary) 12%, var(--background)); color: var(--primary); font-size: 11px; font-weight: 600; }
.ghcn-series-nav__item.is-current .ghcn-series-nav__link { background: var(--secondary); color: var(--foreground); font-weight: 600; }
.ghcn-series-nav__item.is-current .ghcn-series-nav__step { border-color: var(--primary); background: var(--primary); color: var(--primary-foreground); }
${focusWithin('.ghcn-series-nav')}`,
  slots: {
    class: ['ghcn-series-nav'],
    titleClass: ['ghcn-series-nav__title'],
    listClass: ['ghcn-series-nav__list'],
    linkClass: ['ghcn-series-nav__link']
  },
  parameters: {
    variant: { description: 'Box style: default, outline, or compact.', options: ['default', 'outline', 'compact'], default: 'default' },
    seriesSlug: { description: 'Tag slug for the series. Set usePrimaryTag=true only when the primary tag denotes a series.' },
    eyebrow: { description: 'Small uppercase label above the title.', default: 'Series' },
    heading: { description: 'Optional series title override.' }
  },
  notes: 'Uses Ghost native #get posts ordered chronologically by published_at asc.'
});

// 3. magazine-grid
const magazineGrid = pubComponent({
  name: 'magazine-grid',
  description: 'Editorial newsroom grid pairing a large featured lead story with a stacked right-hand dispatch rail.',
  markup: `{{#if posts}}
<section class="ghcn-magazine" data-variant="${choice('variant', ['default', 'reversed', 'compact'])}" aria-label="{{#if heading}}{{heading}}{{else}}Featured stories{{/if}}">
  {{#if heading}}
  <header class="ghcn-magazine__header">
    <h2 class="ghcn-magazine__heading">{{heading}}</h2>
    {{#if actionHref}}<a class="ghcn-magazine__more" href="{{actionHref}}">{{#if actionText}}{{actionText}}{{else}}View all{{/if}} →</a>{{/if}}
  </header>
  {{/if}}
  <div class="ghcn-magazine__grid">
    {{#foreach posts limit="5"}}
    <article class="ghcn-magazine__item {{#if @first}}ghcn-magazine__item--lead{{else}}ghcn-magazine__item--side{{/if}}">
      {{#if @first}}
        {{#if feature_image}}
        <a class="ghcn-magazine__lead-media" href="{{url}}" tabindex="-1" aria-hidden="true">
          <img class="ghcn-magazine__img" src="{{img_url feature_image size="l"}}" alt="{{#if feature_image_alt}}{{feature_image_alt}}{{else}}{{title}}{{/if}}" loading="lazy" />
        </a>
        {{/if}}
        <div class="ghcn-magazine__lead-body">
          <div class="ghcn-magazine__meta">
            {{#if primary_tag}}<a class="ghcn-magazine__tag" href="{{primary_tag.url}}">{{primary_tag.name}}</a><span aria-hidden="true">·</span>{{/if}}
            <time datetime="{{date format="YYYY-MM-DD"}}">{{date format="D MMM YYYY"}}</time>
            <span aria-hidden="true">·</span>
            <span>{{reading_time}}</span>
          </div>
          <h3 class="ghcn-magazine__lead-title"><a href="{{url}}">{{title}}</a></h3>
          {{#if excerpt}}<p class="ghcn-magazine__excerpt">{{excerpt words="28"}}</p>{{/if}}
          {{#primary_author}}<p class="ghcn-magazine__author">By <a href="{{url}}">{{name}}</a></p>{{/primary_author}}
        </div>
      {{else}}
        <div class="ghcn-magazine__side-body">
          <div class="ghcn-magazine__meta">
            {{#if primary_tag}}<a class="ghcn-magazine__tag" href="{{primary_tag.url}}">{{primary_tag.name}}</a><span aria-hidden="true">·</span>{{/if}}
            <time datetime="{{date format="YYYY-MM-DD"}}">{{date format="D MMM"}}</time>
          </div>
          <h3 class="ghcn-magazine__side-title"><a href="{{url}}">{{title}}</a></h3>
          {{#if excerpt}}<p class="ghcn-magazine__side-excerpt">{{excerpt words="16"}}</p>{{/if}}
        </div>
        {{#if feature_image}}
        <a class="ghcn-magazine__side-media" href="{{url}}" tabindex="-1" aria-hidden="true">
          <img class="ghcn-magazine__img" src="{{img_url feature_image size="s"}}" alt="" loading="lazy" />
        </a>
        {{/if}}
      {{/if}}
    </article>
    {{/foreach}}
  </div>
</section>
{{/if}}`,
  css: `.ghcn-magazine { ${section} ${wideSection} }
.ghcn-magazine *, .ghcn-magazine *::before, .ghcn-magazine *::after { box-sizing: border-box; }
.ghcn-magazine__header { display: flex; align-items: baseline; justify-content: space-between; gap: 16px; margin-bottom: 20px; padding-bottom: 12px; border-bottom: 1px solid var(--border); }
.ghcn-magazine__heading { ${sectionTitle} margin: 0; }
.ghcn-magazine__more { font-size: 13.5px; font-weight: 600; color: var(--muted-foreground); text-decoration: none; white-space: nowrap; transition: color 150ms ease; }
.ghcn-magazine__more:hover { color: var(--foreground); }
.ghcn-magazine__grid { display: grid; grid-template-columns: 1fr; gap: 24px; }
@media (min-width: 820px) {
  .ghcn-magazine__grid { grid-template-columns: minmax(0, 1.35fr) minmax(0, 1fr); gap: 0 32px; align-items: start; }
  .ghcn-magazine__item--lead { grid-column: 1; grid-row: 1 / span 6; }
  .ghcn-magazine__item--side { grid-column: 2; }
  .ghcn-magazine:where([data-variant="reversed"]) .ghcn-magazine__grid { grid-template-columns: minmax(0, 1fr) minmax(0, 1.35fr); }
  .ghcn-magazine:where([data-variant="reversed"]) .ghcn-magazine__item--lead { grid-column: 2; }
  .ghcn-magazine:where([data-variant="reversed"]) .ghcn-magazine__item--side { grid-column: 1; }
}
.ghcn-magazine__item--lead { display: grid; gap: 18px; }
.ghcn-magazine__lead-media { display: block; aspect-ratio: 16 / 10; border-radius: calc(${token('panel-radius')} + 6px); overflow: hidden; border: 1px solid color-mix(in srgb, var(--border) 75%, transparent); background: var(--muted); }
.ghcn-magazine__img { display: block; width: 100%; height: 100%; object-fit: cover; transition: transform 420ms cubic-bezier(0.22, 1, 0.36, 1); }
.ghcn-magazine__item:hover .ghcn-magazine__img { transform: scale(1.03); }
.ghcn-magazine__lead-body { display: grid; gap: 10px; }
.ghcn-magazine__meta { display: flex; align-items: center; flex-wrap: wrap; gap: 8px; font-size: 12.5px; color: var(--muted-foreground); }
.ghcn-magazine__tag { display: inline-flex; align-items: center; padding: 3px 10px; border-radius: 9999px; background: var(--secondary); color: var(--foreground); font-size: 11.5px; font-weight: 600; text-decoration: none; transition: background-color 150ms ease, color 150ms ease; }
.ghcn-magazine__tag:hover { background: var(--primary); color: var(--primary-foreground); }
.ghcn-magazine__lead-title { margin: 0; font-size: clamp(26px, 3vw, 36px); font-weight: 700; line-height: 1.15; letter-spacing: -.035em; }
.ghcn-magazine__lead-title a, .ghcn-magazine__side-title a { color: inherit; text-decoration: none; transition: opacity 150ms ease; }
.ghcn-magazine__lead-title a:hover, .ghcn-magazine__side-title a:hover { opacity: 0.78; }
.ghcn-magazine__excerpt { margin: 0; color: var(--muted-foreground); font-size: 15.5px; line-height: 1.6; }
.ghcn-magazine__author { margin: 4px 0 0; font-size: 13px; color: var(--muted-foreground); }
.ghcn-magazine__author a { color: var(--foreground); font-weight: 600; text-decoration: none; }
.ghcn-magazine__author a:hover { text-decoration: underline; }
.ghcn-magazine__item--side { display: flex; align-items: flex-start; justify-content: space-between; gap: 18px; padding-block: 18px; border-bottom: 1px solid var(--border); }
.ghcn-magazine__item--side:nth-child(2) { padding-top: 0; }
.ghcn-magazine__item--side:last-child { border-bottom: 0; padding-bottom: 0; }
.ghcn-magazine__side-body { flex: 1 1 auto; min-width: 0; display: grid; gap: 6px; }
.ghcn-magazine__side-title { ${cardTitle} margin: 0; font-size: 17px; line-height: 1.3; }
.ghcn-magazine__side-excerpt { margin: 0; color: var(--muted-foreground); font-size: 13.5px; line-height: 1.5; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }
.ghcn-magazine:where([data-variant="compact"]) .ghcn-magazine__side-excerpt { display: none; }
.ghcn-magazine__side-media { flex: 0 0 112px; aspect-ratio: 4 / 3; border-radius: ${token('panel-radius')}; overflow: hidden; border: 1px solid color-mix(in srgb, var(--border) 75%, transparent); background: var(--muted); }
@media (prefers-reduced-motion: reduce) { .ghcn-magazine__img { transition: none; transform: none; } }
${focusWithin('.ghcn-magazine')}`,
  slots: {
    class: ['ghcn-magazine'],
    titleClass: ['ghcn-magazine__heading'],
    gridClass: ['ghcn-magazine__grid'],
    itemClass: ['ghcn-magazine__item']
  },
  parameters: {
    variant: { description: 'Layout style: default, reversed, or compact.', options: ['default', 'reversed', 'compact'], default: 'default' },
    heading: { description: 'Optional section heading.' },
    actionText: { description: 'Optional header link label.', default: 'View all' },
    actionHref: { description: 'Optional header link URL.' }
  },
  notes: 'Uses standard Ghost post loop helpers (feature_image, primary_tag, excerpt, reading_time, primary_author).'
});

// 4. comments-section
const commentsSection = pubComponent({
  name: 'comments-section',
  description: 'Styled surface container wrapping Ghost native comments with heading and live comment count badge.',
  markup: `{{#if comments}}
<section class="ghcn-comments" id="{{#if anchor}}{{anchor}}{{else}}comments{{/if}}" data-variant="${choice('variant', ['default', 'minimal', 'muted'])}" aria-label="{{#if heading}}{{heading}}{{else}}Discussion{{/if}}">
  <header class="ghcn-comments__header">
    <div class="ghcn-comments__heading-row">
      <h2 class="ghcn-comments__title">{{#if heading}}{{heading}}{{else}}Discussion{{/if}}</h2>
      <a class="ghcn-comments__count" href="#{{#if anchor}}{{anchor}}{{else}}comments{{/if}}">{{comment_count empty="0 comments" singular="1 comment" plural="% comments"}}</a>
    </div>
    {{#if description}}<p class="ghcn-comments__desc">{{description}}</p>{{/if}}
  </header>
  <div class="ghcn-comments__frame">
    {{comments title="" count=false}}
  </div>
</section>
{{/if}}`,
  css: `.ghcn-comments { ${surface} margin: ${token('section-space')} auto; width: min(100%, 760px); padding: clamp(20px, 3vw, 32px); font-family: inherit; box-shadow: 0 1px 2px rgba(0, 0, 0, .03); }
.ghcn-comments *, .ghcn-comments *::before, .ghcn-comments *::after { box-sizing: border-box; }
.ghcn-comments:where([data-variant="minimal"]) { background: transparent; border: 0; border-top: 1px solid var(--border); border-radius: 0; padding: 28px 0 0; box-shadow: none; }
.ghcn-comments:where([data-variant="muted"]) { background: var(--secondary); border-color: transparent; box-shadow: none; }
.ghcn-comments__header { display: grid; gap: 6px; margin-bottom: 20px; padding-bottom: 14px; border-bottom: 1px solid var(--border); }
.ghcn-comments__heading-row { display: flex; align-items: center; justify-content: space-between; gap: 12px; flex-wrap: wrap; }
.ghcn-comments__title { ${sectionTitle} margin: 0; font-size: 20px; }
.ghcn-comments__count { display: inline-flex; align-items: center; padding: 3px 10px; border-radius: 9999px; border: 1px solid var(--border); background: var(--secondary); color: var(--muted-foreground); font-size: 12px; font-weight: 600; }
.ghcn-comments:where([data-variant="muted"]) .ghcn-comments__count { background: var(--background); }
.ghcn-comments__desc { margin: 0; color: var(--muted-foreground); font-size: 14px; line-height: 1.5; }
.ghcn-comments__frame { min-width: 0; }
.ghcn-comments__frame iframe { max-width: 100%; }
.ghcn-comments-preview { padding: 20px; border: 1px dashed var(--border); border-radius: ${token('control-radius')}; color: var(--muted-foreground); font-size: 13.5px; text-align: center; }
${focusWithin('.ghcn-comments')}`,
  slots: {
    class: ['ghcn-comments'],
    titleClass: ['ghcn-comments__title'],
    countClass: ['ghcn-comments__count']
  },
  parameters: {
    variant: { description: 'Container framing: default, minimal, or muted.', options: ['default', 'minimal', 'muted'], default: 'default' },
    heading: { description: 'Section heading text.', default: 'Discussion' },
    description: { description: 'Optional editorial note above the comment thread.' }
  },
  notes: 'Wraps Ghost native {{comments}} and {{comment_count}} helpers inside {{#post}}.'
});

// 5. reader-controls
const readerControlsScript = `/* ghostcn reader-controls: persists article font size and serif/sans toggle via data attributes (CSP-safe). */
(() => {
  const SIZE_KEY = 'ghcn-reader-size';
  const FONT_KEY = 'ghcn-reader-font';
  const SIZES = ['sm', 'md', 'lg'];

  function readStore(key, allowed, fallback) {
    try {
      const value = localStorage.getItem(key);
      if (allowed.includes(value)) return value;
    } catch {}
    return fallback;
  }

  function apply(root, size, font, persist) {
    const selector = root.dataset.contentSelector || '.ghcn-article-content';
    let target;
    try { target = root.parentElement?.querySelector(selector) || document.querySelector(selector); } catch { return; }
    const anchor = persist && target && [...target.querySelectorAll('p,li,h2,h3')].find(p => {
      const box = p.getBoundingClientRect();
      return box.bottom > 0 && box.top < innerHeight / 2;
    });
    const top = anchor && anchor.getBoundingClientRect().top;
    if (target) {
      target.dataset.ghcnFontSize = size;
      target.dataset.ghcnFontFamily = font;
    }
    if (persist) {
      document.querySelectorAll('[data-ghcn-reader-controls]').forEach(other => {
        if (other !== root) apply(other, size, font, false);
      });
      if (anchor) window.scrollBy({ top:anchor.getBoundingClientRect().top - top, behavior:'instant' });
      try { localStorage.setItem(SIZE_KEY, size); localStorage.setItem(FONT_KEY, font); } catch {}
    }
    root.dataset.sizeValue = size;
    root.dataset.fontValue = font;
    root.querySelectorAll('[data-reader-size]').forEach(btn => {
      btn.setAttribute('aria-pressed', String(btn.dataset.readerSize === size));
    });
    root.querySelectorAll('[data-reader-font]').forEach(btn => {
      btn.setAttribute('aria-pressed', String(btn.dataset.readerFont === font));
    });
  }

  function init() {
    const initialSize = readStore(SIZE_KEY, SIZES, 'md');
    const initialFont = readStore(FONT_KEY, ['sans', 'serif'], 'sans');
    document.querySelectorAll('[data-ghcn-reader-controls]').forEach(root => {
      if (root.dataset.ghcnReaderReady) return;
      root.dataset.ghcnReaderReady = 'true';
      apply(root, initialSize, initialFont, false);
      root.querySelector('[data-reader-reset]')?.addEventListener('click', () => apply(root, 'md', 'sans', true));
      root.querySelectorAll('[data-reader-size]').forEach(btn => {
        btn.addEventListener('click', () => {
          const next = btn.dataset.readerSize;
          if (SIZES.includes(next)) apply(root, next, root.dataset.fontValue || 'sans', true);
        });
      });
      root.querySelectorAll('[data-reader-font]').forEach(btn => {
        btn.addEventListener('click', () => {
          const next = btn.dataset.readerFont;
          if (next === 'sans' || next === 'serif') apply(root, root.dataset.sizeValue || 'md', next, true);
        });
      });
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init, { once: true });
  else init();
})();`;

const readerControls = pubComponent({
  name: 'reader-controls',
  description: 'Compact reading comfort toolbar letting readers adjust article font size and serif/sans typeface with localStorage persistence.',
  markup: `<div class="ghcn-reader-controls" data-ghcn-reader-controls data-variant="${choice('variant', ['default', 'outline', 'compact'])}" data-content-selector="{{#if contentSelector}}{{contentSelector}}{{else}}.ghcn-article-content{{/if}}" role="group" aria-label="{{#if ariaLabel}}{{ariaLabel}}{{else}}Reading display preferences{{/if}}">
  <div class="ghcn-reader-controls__group" role="group" aria-label="Text size">
    <button type="button" class="ghcn-reader-controls__btn" data-reader-size="sm" aria-label="Smaller text" aria-pressed="false">A-</button>
    <button type="button" class="ghcn-reader-controls__btn" data-reader-size="md" aria-label="Default text size" aria-pressed="true">A</button>
    <button type="button" class="ghcn-reader-controls__btn" data-reader-size="lg" aria-label="Larger text" aria-pressed="false">A+</button>
  </div>
  <span class="ghcn-reader-controls__divider" aria-hidden="true"></span>
  <div class="ghcn-reader-controls__group" role="group" aria-label="Typeface">
    <button type="button" class="ghcn-reader-controls__btn" data-reader-font="sans" aria-pressed="true">Sans</button>
    <button type="button" class="ghcn-reader-controls__btn ghcn-reader-controls__btn--serif" data-reader-font="serif" aria-pressed="false">Serif</button>
  </div>
  <button class="ghcn-reader-controls__btn" type="button" data-reader-reset>Reset</button>
</div>`,
  css: `.ghcn-reader-controls { box-sizing: border-box; display: inline-flex; align-items: center; gap: 6px; padding: 4px; border: 1px solid var(--border); border-radius: 9999px; background: var(--secondary); color: var(--foreground); font-family: inherit; font-size: 13px; line-height: 1; }
.ghcn-reader-controls *, .ghcn-reader-controls *::before, .ghcn-reader-controls *::after { box-sizing: border-box; }
.ghcn-reader-controls:where([data-variant="outline"]) { background: var(--card, var(--background)); border-radius: ${token('control-radius')}; }
.ghcn-reader-controls:where([data-variant="compact"]) { padding: 2px; gap: 4px; font-size: 12px; }
.ghcn-reader-controls__group { display: inline-flex; align-items: center; gap: 2px; }
.ghcn-reader-controls__divider { width: 1px; height: 18px; background: var(--border); }
.ghcn-reader-controls__btn { display: inline-flex; align-items: center; justify-content: center; min-width: 30px; height: 28px; padding: 0 9px; border: 1px solid transparent; border-radius: 9999px; background: transparent; color: var(--muted-foreground); font: inherit; font-weight: 600; cursor: pointer; transition: background-color 150ms ease, color 150ms ease, border-color 150ms ease; }
.ghcn-reader-controls:where([data-variant="outline"]) .ghcn-reader-controls__btn { border-radius: calc(${token('control-radius')} - 2px); }
.ghcn-reader-controls:where([data-variant="compact"]) .ghcn-reader-controls__btn { min-width: 26px; height: 24px; padding: 0 7px; }
.ghcn-reader-controls__btn--serif { font-family: Georgia, Cambria, "Times New Roman", Times, serif; }
.ghcn-reader-controls__btn:hover { color: var(--foreground); }
.ghcn-reader-controls__btn[aria-pressed="true"] { background: var(--background); color: var(--foreground); border-color: var(--border); box-shadow: 0 1px 2px rgba(0, 0, 0, .06); }
[data-ghcn-font-size="sm"] { font-size: 15px; line-height: 1.65; }
[data-ghcn-font-size="md"] { font-size: 17px; line-height: 1.72; }
[data-ghcn-font-size="lg"] { font-size: 20px; line-height: 1.78; }
[data-ghcn-font-family="serif"] { font-family: Georgia, Cambria, "Times New Roman", Times, serif; }
[data-ghcn-font-family="sans"] { font-family: inherit; }
${focusWithin('.ghcn-reader-controls')}`,
  slots: {
    class: ['ghcn-reader-controls'],
    buttonClass: ['ghcn-reader-controls__btn']
  },
  parameters: {
    variant: { description: 'Toolbar style: default, outline, or compact.', options: ['default', 'outline', 'compact'], default: 'default' },
    contentSelector: { description: 'CSS selector of the article body container to style.', default: '.ghcn-article-content' },
    ariaLabel: { description: 'Accessible toolbar label.', default: 'Reading display preferences' }
  },
  scripts: [{ name: 'reader-controls.js', type: 'js', target: 'assets/js/components/reader-controls.js', content: readerControlsScript }],
  notes: 'CSP-safe data-attribute toggles persisted in localStorage; zero external dependencies.'
});

// 6. pull-quote
const pullQuote = pubComponent({
  name: 'pull-quote',
  description: 'Editorial pull quote and reader testimonial block with accent rule, optional avatar, and centered/card variants.',
  markup: `<figure class="ghcn-pull-quote" data-variant="${choice('variant', ['default', 'centered', 'card'])}" data-size="${choice('size', sizes)}">
  <svg class="ghcn-pull-quote__mark" aria-hidden="true" viewBox="0 0 24 24" width="24" height="24" fill="currentColor"><path d="M9.98 6.5c-2.6 1.24-4.18 3.38-4.44 6.13.45-.18.96-.28 1.5-.28 1.98 0 3.46 1.46 3.46 3.44 0 2.02-1.56 3.6-3.66 3.6-2.46 0-4.24-1.94-4.24-4.96 0-4.28 2.46-7.68 6.5-9.53l.88 1.6Zm10.5 0c-2.6 1.24-4.18 3.38-4.44 6.13.45-.18.96-.28 1.5-.28 1.98 0 3.46 1.46 3.46 3.44 0 2.02-1.56 3.6-3.66 3.6-2.46 0-4.24-1.94-4.24-4.96 0-4.28 2.46-7.68 6.5-9.53l.88 1.6Z"/></svg>
  <blockquote class="ghcn-pull-quote__text">
    {{#> @partial-block}}{{#if quote}}<p>{{quote}}</p>{{else}}<p>Independent publishing works best when the design gets out of the way and lets ideas breathe.</p>{{/if}}{{/@partial-block}}
  </blockquote>
  <figcaption class="ghcn-pull-quote__cite">
    {{#if avatar}}<img class="ghcn-pull-quote__avatar" src="{{img_url avatar size="xs"}}" alt="{{#if attribution}}{{attribution}}{{else}}Reader{{/if}}" loading="lazy" />{{/if}}
    <span class="ghcn-pull-quote__meta">
      <strong class="ghcn-pull-quote__author">{{#if attribution}}{{attribution}}{{else}}Alex Reader{{/if}}</strong>
      {{#if role}}<span class="ghcn-pull-quote__role">{{role}}</span>{{/if}}
    </span>
  </figcaption>
</figure>`,
  css: `.ghcn-pull-quote { box-sizing: border-box; margin: ${token('section-space')} 0; padding: 6px 0 6px 22px; border-left: 3px solid var(--primary); font-family: inherit; color: var(--foreground); }
.ghcn-pull-quote *, .ghcn-pull-quote *::before, .ghcn-pull-quote *::after { box-sizing: border-box; }
.ghcn-pull-quote__mark { display: block; margin-bottom: 10px; color: var(--primary); opacity: .75; }
.ghcn-pull-quote__text { margin: 0; font-size: clamp(19px, 2.2vw, 24px); font-weight: 500; line-height: 1.45; letter-spacing: -.018em; color: var(--foreground); }
.ghcn-pull-quote__text p { margin: 0; }
.ghcn-pull-quote__cite { display: flex; align-items: center; gap: 10px; margin-top: 14px; font-size: 13.5px; color: var(--muted-foreground); }
.ghcn-pull-quote__avatar { width: 32px; height: 32px; border-radius: 9999px; object-fit: cover; border: 1px solid var(--border); }
.ghcn-pull-quote__meta { display: flex; flex-wrap: wrap; align-items: baseline; gap: 4px 8px; }
.ghcn-pull-quote__author { color: var(--foreground); font-weight: 600; }
.ghcn-pull-quote__role { color: var(--muted-foreground); }
.ghcn-pull-quote:where([data-variant="centered"]) { border-left: 0; border-block: 1px solid var(--border); padding: 28px 16px; text-align: center; }
.ghcn-pull-quote:where([data-variant="centered"]) .ghcn-pull-quote__mark { margin-inline: auto; }
.ghcn-pull-quote:where([data-variant="centered"]) .ghcn-pull-quote__text { max-width: 44ch; margin-inline: auto; }
.ghcn-pull-quote:where([data-variant="centered"]) .ghcn-pull-quote__cite { justify-content: center; }
.ghcn-pull-quote:where([data-variant="card"]) { ${surface} border-left: 1px solid var(--border); padding: ${token('panel-padding')}; box-shadow: 0 1px 2px rgba(0, 0, 0, .04); }
.ghcn-pull-quote:where([data-size="sm"]) .ghcn-pull-quote__text { font-size: 16.5px; }
.ghcn-pull-quote:where([data-size="lg"]) .ghcn-pull-quote__text { font-size: clamp(22px, 3vw, 30px); line-height: 1.35; }`,
  slots: {
    class: ['ghcn-pull-quote'],
    quoteClass: ['ghcn-pull-quote__text'],
    citeClass: ['ghcn-pull-quote__cite']
  },
  parameters: {
    variant: { description: 'Quote layout: default, centered, or card.', options: ['default', 'centered', 'card'], default: 'default' },
    size: { description: 'Typography scale: sm, default, or lg.', options: sizes, default: 'default' },
    quote: { description: 'Escaped quote text (or pass rich HTML as a partial block).' },
    attribution: { description: 'Attribution name.' },
    role: { description: 'Optional publication, title, or source.' },
    avatar: { description: 'Optional author avatar image URL.' }
  },
  notes: 'Pure CSS editorial blockquote supporting plain text or nested partial blocks.'
});

module.exports = [tagBar, seriesNav, magazineGrid, commentsSection, readerControls, pullQuote];

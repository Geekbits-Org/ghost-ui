const { applyStyleSlots } = require('./component-styling');
const { token, section, sectionTitle, surface, cardTitle, grid, focus } = require('./component-defaults');
const component = (name, description, partial, css, slots, extra = [], extraSlots = {}, parameters) => applyStyleSlots({
  name, type: 'components:content', description, dependencies: [], ghost_version: '>=5.0.0',
  ...(parameters ? { parameters } : {}),
  files: [{ name: `${name}.hbs`, type: 'partial', target: `partials/components/${name}.hbs`, content: partial },
    { name: `${name}.css`, type: 'style', target: `assets/css/components/${name}.css`, content: css }, ...extra],
  gscan: { rules_satisfied: ['GS010-PJ-VALID'], notes: 'Uses native Ghost post data and optional progressive enhancement.' }
}, slots, { extraSlots });

const relatedBody = `{{#if posts}}
<section class="ghcn-related" aria-label="{{t "Related posts"}}">
  <h2 class="ghcn-related__title">{{#if ghostcnStyles.heading}}{{ghostcnStyles.heading}}{{else}}Keep reading{{/if}}</h2>
  <div class="ghcn-related__grid">
    {{#foreach posts}}
    <article class="ghcn-related__card">
      {{#if feature_image}}<a class="ghcn-related__image-link" href="{{url}}" tabindex="-1" aria-hidden="true"><img class="ghcn-related__image" src="{{img_url feature_image size="m"}}" alt="" loading="lazy" /></a>{{/if}}
      <div class="ghcn-related__content"><h3 class="ghcn-related__card-title"><a href="{{url}}">{{title}}</a></h3><p class="ghcn-related__description">{{excerpt words="20"}}</p></div>
    </article>
    {{/foreach}}
  </div>
</section>
{{/if}}`;
const related = component('related-posts', 'Related reading from the same primary tag, excluding the current post; recent posts when untagged.', `{{!-- Use inside {{#post}}. heading overrides the section title. Empty results render nothing. --}}
{{#if primary_tag}}
{{#get "posts" filter="id:-{{id}}+tag:{{primary_tag.slug}}" limit="3" include="tags,authors"}}${relatedBody}{{/get}}
{{else}}
{{#get "posts" filter="id:-{{id}}" limit="3" include="tags,authors"}}${relatedBody}{{/get}}
{{/if}}`, `
.ghcn-related { ${section} }
.ghcn-related__title { ${sectionTitle} margin: 0 0 24px; }
.ghcn-related__grid { display: grid; grid-template-columns: 1fr; gap: 32px 28px; }
@media (min-width: 640px) { .ghcn-related__grid { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
@media (min-width: 980px) { .ghcn-related__grid { grid-template-columns: repeat(3, minmax(0, 1fr)); } }
.ghcn-related__card { box-sizing: border-box; min-width: 0; background: transparent; color: var(--foreground); display: flex; flex-direction: column; gap: 14px; }
.ghcn-related__image-link { display: block; aspect-ratio: 16 / 10; overflow: hidden; border-radius: calc(${token('panel-radius')} + 4px); border: 1px solid color-mix(in srgb, var(--border) 75%, transparent); background: var(--muted); }
.ghcn-related__image { display: block; width: 100%; height: 100%; object-fit: cover; transition: transform 400ms cubic-bezier(0.22, 1, 0.36, 1); }
.ghcn-related__card:hover .ghcn-related__image { transform: scale(1.03); }
.ghcn-related__content { padding: 0 2px; }
.ghcn-related__card-title { ${cardTitle} margin: 0 0 6px; }
.ghcn-related__card-title a { color: inherit; text-decoration: none; transition: opacity 150ms ease; }
.ghcn-related__card-title a:hover { opacity: 0.78; }
.ghcn-related__description { color: var(--muted-foreground); font-size: 14.5px; line-height: 1.55; margin: 0; display: -webkit-box; -webkit-box-orient: vertical; -webkit-line-clamp: 2; overflow: hidden; }
.ghcn-related a:focus-visible { ${focus} }
`, { class: ['ghcn-related'], titleClass: ['ghcn-related__title'], gridClass: ['ghcn-related__grid'], cardClass: ['ghcn-related__card'], cardTitleClass: ['ghcn-related__card-title'], imageClass: ['ghcn-related__image'], contentClass: ['ghcn-related__content'], descriptionClass: ['ghcn-related__description'] }, [], {}, {
  heading: { description: 'Optional section heading override.', default: 'Keep reading' }
});

const navigation = component('post-navigation', 'Accessible chronological previous/next post links, with no dead links at either end.', `{{!-- Use inside {{#post}}. Native helpers hide missing neighbors. --}}
<nav class="ghcn-post-navigation" aria-label="Post navigation">{{~#prev_post~}}<a class="ghcn-post-navigation__link" href="{{url}}" rel="prev"><span class="ghcn-post-navigation__label">Previous post</span><span class="ghcn-post-navigation__title">{{title}}</span></a>{{~/prev_post~}}{{~#next_post~}}<a class="ghcn-post-navigation__link ghcn-post-navigation__link--next" href="{{url}}" rel="next"><span class="ghcn-post-navigation__label">Next post</span><span class="ghcn-post-navigation__title">{{title}}</span></a>{{~/next_post~}}</nav>`, `
.ghcn-post-navigation { ${section} display: grid; grid-template-columns: repeat(2,minmax(0,1fr)); gap: ${token('grid-gap')}; }
.ghcn-post-navigation:empty { display: none; }
.ghcn-post-navigation__link { ${surface} display: flex; flex-direction: column; gap: 4px; padding: ${token('panel-padding')}; text-decoration: none; }
.ghcn-post-navigation__link--next { grid-column: 2; text-align: right; }
.ghcn-post-navigation__label { font-size: ${token('text-meta')}; color: var(--muted-foreground); }
.ghcn-post-navigation__title { font-weight: 600; overflow-wrap: anywhere; }
.ghcn-post-navigation__link:hover .ghcn-post-navigation__title { text-decoration: underline; }
.ghcn-post-navigation__link:focus-visible { ${focus} }
@media(max-width:620px) { .ghcn-post-navigation { grid-template-columns: 1fr; } .ghcn-post-navigation__link--next { grid-column: 1; } }
`, { class: ['ghcn-post-navigation'], cardClass: ['ghcn-post-navigation__link'], titleClass: ['ghcn-post-navigation__title'], labelClass: ['ghcn-post-navigation__label'] });

const tags = component('tag-list', 'Linked public tags for the current post, omitting internal tags and empty tag lists.', `{{!-- Use inside {{#post}}; Ghost foreach filters internal tags. --}}
{{#foreach tags visibility="public"}}{{#if @first}}<nav class="ghcn-tag-list" aria-label="Post tags"{{#if ghostcnStyles.limit}} data-limit="{{ghostcnStyles.limit}}"{{/if}}><ul class="ghcn-tag-list__items">{{/if}}<li><a class="ghcn-tag-list__link" href="{{url}}">{{name}}</a></li>{{#if @last}}</ul></nav>{{/if}}{{/foreach}}`, `
.ghcn-tag-list { ${section} }
.ghcn-tag-list__items { display: flex; flex-wrap: wrap; gap: .5rem; list-style: none; padding: 0; margin: 0; }
.ghcn-tag-list__link { display: block; padding: 5px 10px; background: var(--secondary); color: var(--secondary-foreground); border: 1px solid var(--border); border-radius: 999px; font-size: ${token('text-meta')}; font-weight: 600; text-decoration: none; }
.ghcn-tag-list__link:hover { background: var(--secondary); text-decoration: underline; }
.ghcn-tag-list__link:focus-visible { ${focus} }
`, { class: ['ghcn-tag-list'], listClass: ['ghcn-tag-list__items'], linkClass: ['ghcn-tag-list__link'] });

const tocScript = require('./component-defaults').behavior('table-of-contents');
const toc = component('table-of-contents', 'Progressively enhanced h2/h3 navigation with collision-safe anchors and keyboard focus.', `{{!-- add manages the deferred script in default.hbs. Set contentSelector for existing themes. --}}
<nav class="ghcn-toc" data-ghcn-toc{{#if minWords}} data-min-words="{{minWords}}"{{/if}}{{#if minHeadings}} data-min-headings="{{minHeadings}}"{{/if}}{{#if collapsible}} data-collapsible{{/if}} data-toc-content="{{#if contentSelector}}{{contentSelector}}{{else}}.ghcn-article-content{{/if}}" data-link-class="{{linkClass}}" aria-label="{{#if heading}}{{heading}}{{else}}{{t "On this page"}}{{/if}}" hidden>
  <h2 class="ghcn-toc__title"><svg aria-hidden="true" viewBox="0 0 20 20" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"><path d="M5 5h11M5 10h8M5 15h5M2 5h.01M2 10h.01M2 15h.01"/></svg>{{#if heading}}{{heading}}{{else}}{{t "On this page"}}{{/if}}</h2>
  <ol class="ghcn-toc__list" data-toc-list></ol>
</nav>`, `
.ghcn-toc { ${section} }
.ghcn-toc[hidden], .ghcn-toc__list[hidden] { display: none; }
.ghcn-toc__title button { display:flex; align-items:center; width:100%; gap:8px; min-height: 40px; border:0; padding:0; background:none; color:inherit; font:inherit; text-align:start; cursor:pointer; }
.ghcn-toc__title button::after { content:"+"; margin-inline-start:auto; font-size:1.4em; }
.ghcn-toc__title button[aria-expanded="true"]::after { content:"−"; }
.ghcn-toc__title { display: flex; align-items: center; gap: 8px; margin: 0 0 10px; color: var(--muted-foreground); font: inherit; font-size: ${token('text-small')}; font-weight: 600; }
.ghcn-toc__title svg { flex: none; }
.ghcn-toc__list { list-style: none; padding: 0; margin: 0; border-inline-start: 1px solid var(--border); }
.ghcn-toc__item { margin: 0; padding: 0; }
.ghcn-toc__link { position: relative; display: block; padding: 7px 12px; color: var(--muted-foreground); font-size: ${token('text-small')}; line-height: 1.45; text-decoration: none; overflow-wrap: anywhere; }
:where(.ghcn-toc__item--nested) > .ghcn-toc__link { padding-inline-start: 26px; }
.ghcn-toc__link:hover, .ghcn-toc__link:where([aria-current="location"]) { color: var(--foreground); }
.ghcn-toc__link:where([aria-current="location"]) { font-weight: 600; }
.ghcn-toc__link:where([aria-current="location"])::before { content: ""; position: absolute; inset-block: 4px; inset-inline-start: -1px; width: 2px; border-radius: 2px; background: currentColor; }
.ghcn-toc__link:focus-visible { ${focus} }
:where([data-ghcn-toc-heading]) { scroll-margin-block-start: var(--ghcn-toc-offset, 80px); }
@media (min-width: 1024px) {
  .ghcn-toc:where(.ghcn-toc--sticky) { position: sticky; inset-block-start: var(--ghcn-toc-top, 80px); align-self: start; margin-block-start: 0; }
  :where(.ghcn-toc--sticky) .ghcn-toc__list { max-block-size: max(120px, 100dvh - var(--ghcn-toc-top, 80px) - 56px); overflow-y: auto; }
  :where(.ghcn-toc--sticky) .ghcn-toc__link:focus-visible { outline-offset: -2px; }
}
`, { class: ['ghcn-toc'], titleClass: ['ghcn-toc__title'], listClass: ['ghcn-toc__list'] }, [{ name: 'table-of-contents.js', type: 'js', target: 'assets/js/components/table-of-contents.js', content: tocScript }], { linkClass: ['.ghcn-toc__link'] }, {
  heading: { description: 'Optional heading for the table of contents.', default: 'On this page' },
  minHeadings: { description: 'Minimum eligible section headings. Defaults to two.' },
  minWords: { description: 'Optional minimum whitespace-separated word count.' },
  collapsible: { description: 'Allow collapsing and start closed on small screens.' },
  contentSelector: { description: 'CSS selector for the article container to scan.', default: '.ghcn-article-content' }
});

module.exports = [related, navigation, toc, tags];

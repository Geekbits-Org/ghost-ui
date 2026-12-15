const { applyStyleSlots } = require('./component-styling');
const { token, surface, cardTitle, focusWithin } = require('./component-defaults');

const choice = (key, values, fallback = 'default') => values
  .filter(value => value !== fallback)
  .reduceRight((otherwise, value) => `{{#match ${key} "${value}"}}${value}{{else}}${otherwise}{{/match}}`, fallback);

const scope = ':is(.ghcn-koenig, .gh-content, .ghcn-article-content)';

const koenigCards = applyStyleSlots({
  name: 'koenig-cards',
  type: 'components:content',
  description: 'Token-aligned theme stylesheet and prose wrapper for all native Ghost Koenig editor cards (bookmark, callout, toggle, gallery, button, file, audio, product, signup, header, blockquote).',
  dependencies: [],
  ghost_version: '>=5.0.0',
  parameters: {
    variant: {
      description: 'Prose and card presentation: default, editorial (serif captions & hairline frames), or compact.',
      options: ['default', 'editorial', 'compact'],
      default: 'default'
    },
    width: {
      description: 'Reading measure preset: default (68ch), narrow (58ch), or wide (80ch).',
      options: ['default', 'narrow', 'wide'],
      default: 'default'
    }
  },
  files: [
    {
      name: 'koenig-cards.hbs',
      type: 'partial',
      target: 'partials/components/koenig-cards.hbs',
      content: `<div class="ghcn-koenig" data-variant="${choice('variant', ['default', 'editorial', 'compact'])}" data-width="${choice('width', ['default', 'narrow', 'wide'])}">
  {{#> @partial-block}}{{content}}{{/@partial-block}}
</div>`
    },
    {
      name: 'koenig-cards.css',
      type: 'style',
      target: 'assets/css/components/koenig-cards.css',
      content: `/* ghostcn: Koenig Editor Card Theme Pack */
.ghcn-koenig {
  box-sizing: border-box;
  width: min(100%, var(--ghcn-koenig-measure, 68ch));
  margin-inline: auto;
  color: var(--foreground);
  font-family: var(--ghcn-font-prose, var(--gh-font-body, inherit));
  font-size: ${token('text-prose')};
  line-height: ${token('leading-prose')};
}
.ghcn-koenig *, .ghcn-koenig *::before, .ghcn-koenig *::after { box-sizing: border-box; }
.ghcn-koenig:where([data-width="narrow"]) { --ghcn-koenig-measure: 58ch; }
.ghcn-koenig:where([data-width="wide"]) { --ghcn-koenig-measure: 80ch; }
.ghcn-koenig > * { margin-block: 0 var(--ghcn-paragraph-gap, 1.25em); }
.ghcn-koenig > :is(h1,h2,h3,h4,h5,h6) { font-family: var(--ghcn-font-heading, var(--gh-font-heading, inherit)); line-height: ${token('leading-section')}; letter-spacing: ${token('tracking-section')}; margin-block: var(--ghcn-heading-gap, 1.25em) .5em; }
.ghcn-koenig > :is(h1,h2) { font-size: min(1.75em, var(--ghcn-prose-heading-max, 36px)); }
.ghcn-koenig > h3 { font-size: min(1.4em, var(--ghcn-prose-subheading-max, 28px)); }
.ghcn-koenig > h4 { font-size: 1.15em; }
.ghcn-koenig > h5 { font-size: 1.05em; }
.ghcn-koenig > h6 { font-size: 1em; font-style: italic; }
.ghcn-koenig > :first-child { margin-top: 0; }
.ghcn-koenig :is(pre,code) { font-family: ${token('font-mono')}; }
.ghcn-koenig pre { max-width: 100%; overflow: auto; }
.ghcn-koenig pre code { font-size: inherit; }
.ghcn-koenig > *:last-child { margin-bottom: 0; }

/* Shared card spacing & captions */
${scope} .kg-card { margin-block: 28px; max-width: 100%; }
${scope} .kg-card figcaption { margin-top: 10px; font-size: ${token('text-meta')}; line-height: 1.5; color: var(--muted-foreground); text-align: center; }
${scope} .kg-card figcaption a { color: var(--foreground); text-decoration: underline; text-underline-offset: 3px; }
.ghcn-koenig:where([data-variant="compact"]) .kg-card { margin-block: 18px; }
.ghcn-koenig:where([data-variant="editorial"]) .kg-card figcaption { font-style: italic; text-align: start; }

/* Image & Gallery cards */
${scope} .kg-image-card { margin-inline: 0; }
${scope} .kg-image-card img { display: block; width: 100%; height: auto; border-radius: ${token('panel-radius')}; border: 1px solid color-mix(in srgb, var(--border) 75%, transparent); background: var(--muted); }
${scope} .kg-gallery-container { display: flex; flex-direction: column; gap: 10px; }
${scope} .kg-gallery-row { display: flex; flex-direction: row; justify-content: center; gap: 10px; }
${scope} .kg-gallery-image img { display: block; width: 100%; height: 100%; object-fit: cover; border-radius: ${token('control-radius')}; }

/* Callout card */
${scope} .kg-callout-card { ${surface} display: flex; align-items: flex-start; gap: 14px; padding: 18px 20px; border-inline-start: 3px solid var(--ghcn-mark, var(--primary)); }
${scope} .kg-callout-card.kg-callout-card-grey { background: var(--secondary); border-color: var(--border); border-inline-start-color: var(--foreground); }
${scope} .kg-callout-card.kg-callout-card-white { background: var(--card); border-color: var(--border); }
${scope} .kg-callout-card.kg-callout-card-accent { background: color-mix(in srgb, var(--primary) 10%, var(--card)); border-color: color-mix(in srgb, var(--primary) 28%, var(--border)); border-inline-start-color: var(--ghcn-mark, var(--primary)); }
${scope} .kg-callout-emoji { flex: 0 0 auto; font-size: 20px; line-height: 1.4; }
${scope} .kg-callout-text { flex: 1 1 auto; min-width: 0; font-size: 15px; line-height: 1.6; color: var(--foreground); }
${scope} .kg-callout-text a { color: inherit; text-decoration: underline; text-underline-offset: 3px; }
.ghcn-koenig:where([data-variant="compact"]) .kg-callout-card { padding: 14px 16px; }

/* Bookmark card */
${scope} .kg-bookmark-card { margin-inline: 0; }
${scope} .kg-bookmark-container { ${surface} display: grid; grid-template-columns: minmax(0, 1fr) minmax(140px, 32%); overflow: hidden; text-decoration: none; color: var(--foreground); box-shadow: 0 1px 2px rgb(0 0 0 / .03); transition: border-color ${token('release')} ${token('ease-out')}, background-color ${token('release')} ${token('ease-out')}; }
${scope} .kg-bookmark-container:hover { border-color: color-mix(in srgb, var(--foreground) 28%, var(--border)); }
${scope} .kg-bookmark-content { display: flex; flex-direction: column; justify-content: space-between; gap: 8px; padding: 18px 20px; min-width: 0; }
${scope} .kg-bookmark-title { ${cardTitle} }
${scope} .kg-bookmark-description { font-size: 13.5px; line-height: 1.5; color: var(--muted-foreground); display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }
${scope} .kg-bookmark-metadata { display: flex; flex-wrap: wrap; align-items: center; gap: 6px 10px; margin-top: 4px; font-size: 12.5px; font-weight: 500; color: var(--muted-foreground); }
${scope} .kg-bookmark-icon { width: 16px; height: 16px; border-radius: 3px; object-fit: contain; }
${scope} .kg-bookmark-author::after { content: "·"; margin-inline-start: 10px; opacity: .55; }
${scope} .kg-bookmark-thumbnail { position: relative; min-height: 140px; background: var(--muted); border-inline-start: 1px solid var(--border); }
${scope} .kg-bookmark-thumbnail img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; border: 0; border-radius: 0; }
@media (max-width: 600px) {
  ${scope} .kg-bookmark-container { grid-template-columns: 1fr; }
  ${scope} .kg-bookmark-thumbnail { order: -1; min-height: 180px; border-inline-start: 0; border-bottom: 1px solid var(--border); }
}

/* Toggle card */
${scope} .kg-toggle-card { ${surface} padding: 16px 20px; }
${scope} .kg-toggle-heading { display: flex; align-items: center; justify-content: space-between; gap: 14px; cursor: pointer; }
${scope} .kg-toggle-heading-text { ${cardTitle} margin: 0; }
${scope} .kg-toggle-card-icon { flex: 0 0 auto; display: inline-flex; align-items: center; justify-content: center; width: 32px; height: 32px; border: 1px solid var(--border); border-radius: 9999px; background: var(--secondary); color: var(--foreground); cursor: pointer; transition: transform ${token('indicator')} ${token('ease-out')}, background-color ${token('release')}; }
${scope} .kg-toggle-card[data-kg-toggle-state="open"] .kg-toggle-card-icon { transform: rotate(180deg); }
${scope} .kg-toggle-content { margin-top: 12px; padding-top: 12px; border-top: 1px solid var(--border); font-size: 15px; line-height: 1.6; color: var(--muted-foreground); }
${scope} .kg-toggle-content > *:first-child { margin-top: 0; }
${scope} .kg-toggle-content > *:last-child { margin-bottom: 0; }
${scope} .kg-toggle-card[data-kg-toggle-state="close"] .kg-toggle-content { display: none; }

/* Button card */
${scope} .kg-button-card { display: flex; width: 100%; }
${scope} .kg-button-card.kg-align-center { justify-content: center; }
${scope} .kg-button-card.kg-align-left { justify-content: flex-start; }
${scope} .kg-button-card .kg-btn { display: inline-flex; align-items: center; justify-content: center; min-height: 42px; padding: 0 22px; border-radius: ${token('control-radius')}; border: 1px solid transparent; font-family: inherit; font-size: ${token('text-small')}; font-weight: 600; text-decoration: none; cursor: pointer; transition: opacity ${token('release')}, translate ${token('release')} ${token('ease-out')}; }
${scope} .kg-button-card .kg-btn-accent { background: var(--primary); color: var(--primary-foreground); }
${scope} .kg-button-card .kg-btn:hover { opacity: .9; }

/* File, Audio & Product cards */
${scope} .kg-file-card-container,
${scope} .kg-audio-card,
${scope} .kg-product-card-container { ${surface} padding: 18px 20px; color: var(--foreground); }
${scope} .kg-file-card-container { display: flex; align-items: center; justify-content: space-between; gap: 16px; text-decoration: none; }
${scope} .kg-file-card-title { ${cardTitle} }
${scope} .kg-file-card-caption,
${scope} .kg-file-card-metadata { font-size: 13px; color: var(--muted-foreground); }
${scope} .kg-product-card-container { display: grid; gap: 14px; }
${scope} .kg-product-card-image { width: 100%; border-radius: ${token('control-radius')}; }
${scope} .kg-product-card-title { ${cardTitle} margin: 0; }
${scope} .kg-product-card-description { font-size: 14.5px; color: var(--muted-foreground); }
${scope} .kg-product-card-button { display: inline-flex; align-items: center; justify-content: center; min-height: 40px; padding: 0 18px; border-radius: ${token('control-radius')}; background: var(--primary); color: var(--primary-foreground); font-weight: 600; font-size: 14px; text-decoration: none; }

/* Signup & Header cards */
${scope} .kg-signup-card,
${scope} .kg-header-card { border-radius: calc(${token('panel-radius')} + 4px); overflow: hidden; border: 1px solid var(--border); }
${scope} .kg-signup-card-input { min-height: 42px; padding: 8px 14px; border-radius: ${token('control-radius')}; border: 1px solid var(--input); background: var(--background); color: var(--foreground); font: inherit; }
${scope} .kg-signup-card-button { min-height: 42px; padding: 0 20px; border-radius: ${token('control-radius')}; border: 0; background: var(--primary); color: var(--primary-foreground); font: inherit; font-weight: 600; cursor: pointer; }

/* Editorial pull quote (blockquote-alt) */
${scope} .kg-blockquote-alt { margin: 32px 0; padding: 4px 0 4px 22px; border-inline-start: 3px solid var(--ghcn-mark, var(--primary)); font-size: clamp(20px, 2.4vw, 24px); line-height: 1.45; letter-spacing: -.015em; font-weight: 500; color: var(--foreground); }
.ghcn-koenig:where([data-variant="editorial"]) .kg-blockquote-alt { padding: 24px 0; border-inline-start: 0; border-block: 1px solid var(--border); text-align: center; font-style: italic; }

/* Embed card */
${scope} .kg-embed-card { display: flex; flex-direction: column; align-items: center; }
${scope} .kg-embed-card iframe { max-width: 100%; border-radius: ${token('control-radius')}; }
${focusWithin('.ghcn-koenig')}`
    }
  ],
  gscan: {
    rules_satisfied: ['GS010-PJ-VALID'],
    notes: 'Styles native Ghost Koenig cards using Ghostcn semantic design tokens.'
  }
}, {
  class: ['ghcn-koenig']
});

module.exports = [koenigCards];

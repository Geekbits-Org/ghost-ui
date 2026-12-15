// Layout and interaction details applied after each component's base styles.
const { token } = require('./component-defaults');
const ease = token('ease-out');
const item = token('indicator');
const panel = token('panel');
const enter = token('enter');
const control = token('control-radius');
const stacked = '.ghcn-tier-compare__table';
const dock = 'var(--ghcn-dock-space, env(safe-area-inset-bottom, 0px))';

module.exports = {
  button: `
.ghcn-ui-button { font-variant-numeric: tabular-nums; max-width: 100%; }
.ghcn-ui-button[data-pending] { display:inline-grid; place-items:center; }
.ghcn-ui-button[data-pending] span { grid-area:1/1; }
.ghcn-ui-button[data-pending]:not([aria-busy]) span:last-child, .ghcn-ui-button[data-pending][aria-busy] span:first-child { visibility:hidden; }
.ghcn-ui-button[aria-busy="true"] { cursor: progress; }
.ghcn-ui-button:disabled, .ghcn-ui-button[aria-disabled="true"] { opacity: .5; pointer-events: none; }`,
  checkbox: `
.ghcn-ui-checkbox:focus-within { border-color: var(--ring); }
.ghcn-ui-checkbox__input:indeterminate::after { transform: none; width: 10px; height: 2px; margin: 0; background: var(--foreground); border: 0; }
@media (forced-colors:active) { .ghcn-ui-checkbox__input { appearance: auto; } .ghcn-ui-checkbox__input::after { display: none; } }`,
  switch: `
.ghcn-ui-switch:dir(rtl) .ghcn-ui-switch__track { transform:scaleX(-1); direction:ltr; }
.ghcn-ui-switch__copy [role="status"]:empty { display:none; }
.ghcn-ui-switch:has([aria-busy]) { cursor:progress; }
.ghcn-ui-switch:focus-within { border-color: var(--ring); }
.ghcn-ui-switch__thumb { background: var(--background); }
.ghcn-ui-switch__input:checked + .ghcn-ui-switch__track .ghcn-ui-switch__thumb { background: var(--primary-foreground); }
@media (forced-colors:active) { .ghcn-ui-switch__track { outline: 1px solid ButtonText; } .ghcn-ui-switch__thumb { forced-color-adjust: none; background: ButtonText !important; } }`,
  'radio-group': `
.ghcn-ui-radio__option:focus-within { border-color: var(--ring); }
.ghcn-ui-radio__option:has(:disabled) { cursor: not-allowed; opacity: .6; }
@media (pointer:coarse) { .ghcn-ui-radio__option { min-height:44px; } }
@media (forced-colors:active) { .ghcn-ui-radio__input:checked + .ghcn-ui-radio__dot::after { background: Highlight; forced-color-adjust:none; } }`,
  textarea: `.ghcn-ui-textarea textarea { resize: vertical; max-height: 50vh; }
@supports (field-sizing:content) { .ghcn-ui-textarea textarea[data-grow] { field-sizing:content; min-height:6lh; } }`,
  'copy-field': `
.ghcn-copy-field__btn { justify-content: center; min-width: 98px; }
.ghcn-copy-field__row:focus-within { outline: 2px solid var(--ring); outline-offset: 2px; }
.ghcn-copy-field__btn[data-copied] .ghcn-copy-field__icon-check { animation: ghcn-check ${item} ${ease}; }
@keyframes ghcn-check { from { opacity:0; scale:.75; } }`,
  'code-copy': '.ghcn-code-block__copy { min-width: 80px; justify-content: center; }',
  'share-buttons': '.ghcn-share__btn:has([data-copy-label]) { min-width: 104px; justify-content: center; } .ghcn-share__manual { width:100%; padding:8px; color:inherit; background:var(--background); border:1px solid var(--input); }',
  'theme-toggle': '.ghcn-theme-toggle__btn[aria-pressed="true"] { box-shadow: 0 1px 3px #0002; }',
  'reader-controls': `
.ghcn-reader-controls, .ghcn-reader-controls__group { flex-wrap:wrap; max-width:100%; }
.ghcn-reader-controls { border-radius: ${control}; }
.ghcn-reader-controls__btn { white-space: normal; max-width:100%; }
@media (pointer:coarse) { .ghcn-reader-controls__divider { display:none; } }`,
  tabs: `
.ghcn-tabs:not([data-ghcn-tabs-ready]) .ghcn-tabs__list { display: none; }
.ghcn-tabs__panel:focus-visible { outline-offset: -2px; }
.ghcn-tabs__panel:not([hidden]) { animation: ghcn-tab-in ${item} ${ease}; }
@keyframes ghcn-tab-in { from { opacity:.4; } }
.ghcn-tabs[data-variant="default"] .ghcn-tabs__trigger[aria-selected="true"] { border-bottom-color: transparent; }
.ghcn-tabs[data-variant="default"] .ghcn-tabs__trigger[aria-selected="true"]::after { position:absolute; content:""; inset:auto 0 -2px; height:2px; background:currentColor; }`,
  dropdown: `
.ghcn-dropdown__menu { max-inline-size: min(90vw, 360px); max-height: min(60dvh, 420px); overflow:auto; }
.ghcn-dropdown[open] .ghcn-dropdown__menu { animation: ghcn-dropdown-open ${item} ${ease}; }
@keyframes ghcn-dropdown-open { from { opacity:0; translate:0 -4px; } }`,
  tooltip: `
.ghcn-ui-tooltip[data-dismissed] .ghcn-ui-tooltip__bubble { visibility:hidden; opacity:0; }
.ghcn-ui-tooltip .ghcn-ui-tooltip__bubble { max-inline-size:min(240px, 90vw); }
.ghcn-ui-tooltip:is(:hover,:focus-within,[data-pinned]):not([data-dismissed]) .ghcn-ui-tooltip__bubble { pointer-events:auto; visibility:visible; opacity:1; }
.ghcn-ui-tooltip__bubble::before { content:""; position:absolute; inset:-9px; }
.ghcn-ui-tooltip[data-shift="start"] .ghcn-ui-tooltip__bubble { left:0; right:auto; transform:none !important; }
.ghcn-ui-tooltip[data-shift="end"] .ghcn-ui-tooltip__bubble { right:0; left:auto; transform:none !important; }`,
  dialog: `
html:has(.ghcn-dialog[open]) { overflow:hidden; }
.ghcn-dialog { max-height: calc(100dvh - 32px); }
.ghcn-dialog__surface { display:flex; flex-direction:column; max-height:calc(100dvh - 32px); overflow:auto; overscroll-behavior:contain; }
.ghcn-dialog__content { min-height:0; overflow:auto; }
.ghcn-dialog[open] { animation: ghcn-dialog-in ${enter} ${ease}; }
.ghcn-dialog[open]::backdrop { animation: ghcn-dialog-dim ${enter} ease-out; }
@keyframes ghcn-dialog-in { from { opacity:0; translate:0 4px; } }
@keyframes ghcn-dialog-dim { from { opacity:0; } }`,
  drawer: `
html:has(.ghcn-drawer__dialog[open]) { overflow:hidden; }
.ghcn-drawer__dialog { height:100dvh; max-height:100dvh; }
.ghcn-drawer__panel { padding-block: env(safe-area-inset-top) env(safe-area-inset-bottom); overscroll-behavior: contain; }
.ghcn-drawer__body { min-height:0; overscroll-behavior:contain; }
.ghcn-drawer[data-side="left"] { --ghcn-origin:-100%; }
@media (prefers-reduced-motion:no-preference) {
  .ghcn-drawer__dialog[open] { animation:ghcn-drawer-in ${panel} ${ease}; }
  .ghcn-drawer__dialog[open]::backdrop { animation: ghcn-drawer-dim ${enter} ease-out; }
}
@keyframes ghcn-drawer-in { from { translate:var(--ghcn-origin, 100%) 0; } }
@keyframes ghcn-drawer-dim { from { opacity:0; } }`,
  'image-lightbox': `html:has(.ghcn-lightbox__dialog[open]) { overflow:hidden; }
.ghcn-lightbox__dialog[open] { animation:ghcn-zoom-in ${enter} ${ease}; }
.ghcn-lightbox__img { touch-action:pan-y pinch-zoom; }
@keyframes ghcn-zoom-in { from { opacity:0; } }`,
  'site-header': `
.ghcn-header__mobile[open] .ghcn-header__panel { max-height:70dvh; overflow:auto; overscroll-behavior:contain; animation: ghcn-menu-in ${enter} ${ease}; }
.ghcn-header__mobile[open] summary svg { display:none; }
.ghcn-header__mobile[open] summary::after { content:"×"; font-size:22px; }
.ghcn-header__brand { min-width:0; }
.ghcn-header__inner[data-collapse] :is(.ghcn-header__nav,.ghcn-header__actions) { display:none; }
.ghcn-header__inner[data-collapse] .ghcn-header__mobile { display:block; }
@keyframes ghcn-menu-in { from { opacity:0; translate:0 -4px; } }`,
  'mobile-dock': `
.ghcn-mobile-dock__item[aria-current] { background:var(--secondary); color:var(--foreground); box-shadow:inset 0 2px var(--primary); }
@media(max-width:767px) {
  html:has(.ghcn-mobile-dock[data-always-visible="false"]) { --ghcn-dock-space:calc(80px + env(safe-area-inset-bottom, 0px)); scroll-padding-bottom:var(--ghcn-dock-space); }
  body:has(.ghcn-mobile-dock[data-always-visible="false"])::after { content:""; display:block; height:var(--ghcn-dock-space); }
  .ghcn-mobile-dock[data-variant="floating"][data-always-visible="false"] { bottom:calc(12px + env(safe-area-inset-bottom,0px)); }
  body:has(.ghcn-mobile-dock[data-always-visible="false"]) .ghcn-back-to-top { display:none; }
}`,
  'cookie-banner': `
.ghcn-cookie[data-always-visible="false"] { bottom:calc(12px + ${dock}); max-height:calc(100dvh - 32px - ${dock}); overflow:auto; left:16px; }
.ghcn-cookie__actions { flex-wrap:wrap; }
@media (max-height: 480px) {
  body:has(.ghcn-cookie[data-always-visible="false"]:not([hidden])) .ghcn-mobile-dock { visibility:hidden; }
  .ghcn-cookie[data-always-visible="false"] { bottom:env(safe-area-inset-bottom, 0px); max-height:85dvh; }
}
body:has(.ghcn-cookie[data-always-visible="false"]:not([hidden])) :is(.ghcn-sticky-sub,.ghcn-back-to-top) { visibility:hidden; }
.ghcn-cookie__btn { white-space:normal; }`,
  'sticky-subscribe': `
.ghcn-sticky-sub[data-always-visible="false"] { bottom:calc(16px + ${dock}); max-height:calc(100dvh - 32px - ${dock}); overflow:auto; }
.ghcn-sticky-sub[data-visible="false"] { visibility:hidden; }
body:has(.ghcn-sticky-sub[data-visible="true"]) .ghcn-back-to-top { visibility:hidden; }
.ghcn-sticky-sub__close { width:36px; height:36px; top:3px; right:3px; }`,
  toast: `
.ghcn-toast-region[data-inline="false"] { top:calc(16px + env(safe-area-inset-top)); right:16px; bottom:auto; max-height:35dvh; overflow:auto; }
.ghcn-toast { animation:ghcn-toast-in ${enter} ${ease}; }
.ghcn-toast__close { margin-inline-start:auto; }
@keyframes ghcn-toast-in { from { opacity:0; translate:0 -6px; } }`,
  'back-to-top': '.ghcn-back-to-top:not([data-always-visible="true"]) { bottom:calc(20px + env(safe-area-inset-bottom)); }',
  'announcement-bar': '.ghcn-announcement__dismiss { min-width:36px; min-height:36px; }',
  'tier-comparison': `
.ghcn-tier-compare { container-type:inline-size; }
.ghcn-tier-compare__scroll { position:relative; }
.ghcn-tier-compare__amount { font-variant-numeric:tabular-nums; }
.ghcn-tier-compare__cta + .ghcn-tier-compare__cta { margin-block-start:6px; }
@container (max-width:800px) {
  ${stacked}, ${stacked} tbody, ${stacked} tr { display:block; width:100%; }
  ${stacked} thead { position:absolute; clip-path:inset(50%); width:1px; height:1px; overflow:hidden; }
  ${stacked} tbody tr { padding:16px; border-bottom:1px solid var(--border); }
  ${stacked} tbody :is(th,td) { display:block; width:auto; min-width:0; border:0; padding:6px 0; text-align:start; white-space:normal; }
  ${stacked} tbody td[data-label]::before { content:attr(data-label); display:block; color:var(--muted-foreground); font-size:13px; }
  ${stacked} .ghcn-tier-compare__cta { width:100%; }
}`,
  'pricing-table': `
.gh-pricing-price { font-variant-numeric: tabular-nums; }
.gh-pricing[data-billing] .gh-pricing-price[data-pricing-interval] { animation:ghcn-rate ${item} ${ease}; }
.gh-pricing-billing__btn[aria-pressed="true"] { box-shadow:0 1px 4px rgb(0 0 0 / .1); }
@keyframes ghcn-rate { from { opacity:.35; translate:0 3px; } }`,
  'post-carousel': `
.ghcn-carousel__header { flex-wrap:wrap; }
.ghcn-carousel__controls[hidden] { display:none; }
.ghcn-carousel__count { font-size:13px; color:var(--muted-foreground); font-variant-numeric:tabular-nums; }
.ghcn-carousel:dir(rtl) .ghcn-carousel__nav svg { transform:scaleX(-1); }
.ghcn-carousel__track:focus-visible { outline-offset:-2px; }
@media (hover:none) { .ghcn-carousel__card:hover .ghcn-carousel__img { transform: none; } }`,
  'load-more': '.ghcn-load-more { gap:12px; flex-wrap:wrap; align-items:center; } .ghcn-load-more__btn[hidden] { display:none; }',
  'tag-bar': '.ghcn-tag-bar__list { scroll-padding-inline:12px; } .ghcn-tag-bar__link:focus-visible { outline-offset:-3px; }',
  'post-card': `
.gh-post-card-title a:is(:hover,:focus-visible) { text-decoration:underline; text-decoration-thickness:1px; text-underline-offset:4px; opacity:1; }
.gh-post-card:focus-within .gh-post-card-img { transform:scale(1.025); }
@media (hover:none) { .gh-post-card:is(:hover,:focus-within) .gh-post-card-img { transform:none; } }`,
  'post-grid': `
.ghcn-post-grid { container-type:inline-size; }
@container (max-width:600px) { .ghcn-post-grid__grid { grid-template-columns:minmax(0,1fr); gap:24px; } }
@container (min-width:601px) and (max-width:920px) { .ghcn-post-grid__grid { grid-template-columns:repeat(2,minmax(0,1fr)); } }`,
  'magazine-grid': '.ghcn-magazine__header { flex-wrap:wrap; } .ghcn-magazine__more { white-space:normal; }',
  'subscribe-bar': `
.ghcn-subscribe-bar { container-type:inline-size; }
.ghcn-subscribe-bar__button { white-space:normal; }
@container (max-width:340px) { .ghcn-subscribe-bar__row { flex-direction:column; } }`,
  'banner-cta': '.ghcn-banner-cta__actions { min-width:0; flex-wrap:wrap; max-width:100%; } .ghcn-banner-cta__actions .ghcn-banner-cta__btn { white-space:normal; max-width:100%; border-radius:var(--ghcn-control-radius,8px); }',
  'feature-grid': '.ghcn-feature-grid:not(:has(.ghcn-feature-grid__grid > *)) { display:none; } .ghcn-feature-grid__grid { grid-template-columns:repeat(auto-fit,minmax(min(100%,260px),1fr)); }',
  'testimonial-grid': '.ghcn-testimonials:not(:has(figure)) { display:none; } .ghcn-testimonials__grid { grid-template-columns:repeat(auto-fit,minmax(min(100%,260px),1fr)); } .ghcn-testimonials__card:only-child { max-width:65ch; margin-inline:auto; }',
  'logo-cloud': '.ghcn-logo-cloud:not(:has(li)) { display:none; } .ghcn-logo-cloud__item img { max-height:36px; max-width:150px; object-fit:contain; }',
  'stat-strip': '.ghcn-stat-strip:not(:has(dd)) { display:none; } .ghcn-stat-strip__value { font-variant-numeric: tabular-nums; }',
  timeline: '.ghcn-timeline:not(:has(li)) { display:none; }',
  'faq-section': '.ghcn-faq:not(:has(details)) { display:none; } .ghcn-faq__item { scroll-margin-block-start:85px; }',
  'reading-progress': '.ghcn-reading-progress progress[hidden] { display:none; }',
  'issue-archive': '.ghcn-issue-archive__year {grid-column:1/-1; margin:16px 0 4px; font-size:1.3rem;} .ghcn-issue-archive__date { font-variant-numeric:tabular-nums; } .ghcn-issue-archive__link:is(:hover,:focus-visible) { text-decoration:underline; text-underline-offset:4px; }',
  'contact-form': '.ghcn-contact__field [aria-invalid="true"] { border-color:var(--destructive); } .ghcn-contact__field small {color:var(--destructive);} .ghcn-contact__field small:empty {display:none;}',
  'post-navigation': `.ghcn-post-navigation__link[rel="prev"] .ghcn-post-navigation__label::before { content:"← " / ""; display:inline-block; margin-inline-end:6px; transition:translate ${item}; }
.ghcn-post-navigation__link[rel="next"] .ghcn-post-navigation__label::after { content:" →" / ""; display:inline-block; margin-inline-start:6px; transition:translate ${item}; }
.ghcn-post-navigation:dir(rtl) .ghcn-post-navigation__label::before,.ghcn-post-navigation:dir(rtl) .ghcn-post-navigation__label::after { transform:scaleX(-1); }
.ghcn-post-navigation:dir(rtl) { --ghcn-next:-2px; --ghcn-prev:2px; }
.ghcn-post-navigation__link:is(:hover,:focus-visible) .ghcn-post-navigation__label::before { translate:var(--ghcn-prev,-2px) 0; }
.ghcn-post-navigation__link:is(:hover,:focus-visible) .ghcn-post-navigation__label::after { translate:var(--ghcn-next,2px) 0; }
.ghcn-post-navigation:not(:has(a)) { display:none; } .ghcn-post-navigation__link:is(:hover,:focus-visible) .ghcn-post-navigation__title { text-decoration:underline; text-underline-offset:4px; }`,
  recommendations: '.ghcn-recs:not(:has(.recommendation)) { display:none; } .ghcn-recs .recommendation-title::after { content:" ↗" / ""; font-size:.8em; }',
  'post-header': '.ghcn-post-header__title { max-width:28ch; margin-inline:auto; text-wrap:balance; } .ghcn-post-header__excerpt { max-width:64ch; margin-inline:auto; }',
  'pull-quote': '.ghcn-pull-quote blockquote { max-inline-size:44ch; text-wrap:pretty; } .ghcn-pull-quote figcaption { break-before:avoid; }',
  'tag-list': '.ghcn-tag-list li[hidden]{display:none} .ghcn-tag-list button{font:inherit;background:transparent;color:inherit;border:none;text-decoration:underline;cursor:pointer;padding:8px} @media (pointer:coarse) { .ghcn-tag-list__link { min-height:44px; } }',
  'site-footer': '.ghcn-footer a { text-underline-offset:4px; } @media(pointer:coarse){ .ghcn-footer a { display:inline-flex; align-items:center; min-height:44px; } }',
  'reading-meta': '.ghcn-reading-meta :is(a,time) { display:inline-flex; align-items:center; } @media(pointer:coarse){ .ghcn-reading-meta a { min-height:44px; } }',
  'comments-section': '.ghcn-comments__frame:has(iframe){ min-height:120px; } .ghcn-comments__count {text-underline-offset:3px;} .ghcn-comments { scroll-margin-top:var(--ghcn-header-offset,84px); }',

  badge: '.ghcn-ui-badge { max-width:100%; vertical-align:middle; white-space:normal; line-height:1.35; }',
  card: `.ghcn-ui-card { position:relative; transition:border-color ${item}; }
.ghcn-ui-card:has(.ghcn-ui-card__title a:focus-visible) { border-color:var(--ring); }
.ghcn-ui-card__title a { color:inherit; text-underline-offset:4px; }
.ghcn-ui-card:not(:has(:is(.ghcn-ui-card__content,.ghcn-ui-card__footer) :is(a,button,input,textarea,select,summary,[tabindex]))) .ghcn-ui-card__title a::after { position:absolute; content:""; inset:0; }
.ghcn-ui-card :is(.ghcn-ui-card__description,.ghcn-ui-card__content,.ghcn-ui-card__footer) { position:relative; }`,
  alert: '.ghcn-ui-alert__action { color:inherit; font-weight:600; text-underline-offset:3px; }',
  separator: '.ghcn-separator__label { max-width:80%; text-align:center; white-space:normal; }',
  skeleton: '.ghcn-skeleton[data-static] .ghcn-skeleton__block { animation:none; background:var(--muted); } @media(prefers-reduced-motion:no-preference){.ghcn-skeleton[data-delayed] { animation:ghcn-reveal .12s .18s backwards; } @keyframes ghcn-reveal { from {opacity:0} }}',
  'social-links': `@media(hover:none){.ghcn-social-links .ghcn-social-links__link:hover{transform:none!important}}
.ghcn-social-links:not(:has(a)) { display:none; }
.ghcn-social-links[data-labels] .ghcn-social-links__label { position:static; width:auto; height:auto; clip:auto; overflow:visible; }
.ghcn-social-links[data-labels] .ghcn-social-links__link { gap:8px; width:auto; padding-inline:12px; }
@media(pointer:coarse) { .ghcn-social-links__link { min-width:44px; min-height:44px; } }`,
  'archive-header': '.ghcn-archive-header__portrait { object-fit:cover; border-radius:50%; margin-inline:auto; } .ghcn-archive-header__description { max-inline-size:62ch; margin-inline:auto; }',
  'author-card': '.gh-author-card .gh-author-bio { max-width:56ch; text-wrap:pretty; } .gh-author-card .gh-author-avatar { aspect-ratio:1; object-fit:cover; } .gh-author-card .gh-author-meta:empty { display:none; }',
  'author-list': '.ghcn-author-list[data-compact] .gh-author-card { padding:12px; display:flex; gap:12px; align-items:center; } .ghcn-author-list[data-compact] :is(.gh-author-bio,.gh-author-meta) { display:none; } .ghcn-author-list[data-compact] :is(.gh-author-avatar,.gh-author-avatar-fallback) { width:40px; height:40px; }',
  'author-stack': '.ghcn-author-stack__avatar:nth-child(n+4), .ghcn-author-stack [hidden] { display:none; } .ghcn-author-stack button { color:inherit; font:inherit; padding:4px 0; border:none; background:none; text-decoration:underline; cursor:pointer; }',
  'series-nav': '.ghcn-series-nav [hidden] {display:none;} .ghcn-series-nav button, .ghcn-series-nav > a { display:inline-block; margin-block-start:12px; padding:8px; color:inherit; background:none; font:inherit; cursor:pointer; border:0; text-decoration:underline; text-underline-offset:3px; }',
  'category-section': '.ghcn-cat-section[data-variant="compact"] .ghcn-cat-section__media { display:none; } .ghcn-cat-section__header { flex-wrap:wrap; } .ghcn-cat-section__more { white-space:normal; }',
  'featured-posts': '.ghcn-featured__card:only-child { grid-column:1/-1; } .ghcn-featured__card:first-child h3 { text-wrap:balance; font-size:clamp(1.5rem,3vw,2.4rem); line-height:1.16; } .ghcn-featured__heading { flex-wrap:wrap; gap:12px; }',
  'post-list': '.ghcn-post-list__title a:focus-visible { text-decoration:underline; text-underline-offset:3px; } .ghcn-post-list__arrow { transition:translate 160ms ease-out; } .ghcn-post-list__arrow:dir(rtl) { --ghcn-direction:-2px; transform:scaleX(-1); }',
  'breadcrumbs': '.ghcn-breadcrumbs li[hidden]{display:none} .ghcn-breadcrumbs button{min-width:36px;min-height:36px;border-radius:8px;border:1px solid var(--border);background:var(--card);color:var(--foreground);cursor:pointer} .ghcn-breadcrumbs__list { flex-wrap:wrap; } .ghcn-breadcrumbs__current { white-space:normal; } .ghcn-breadcrumbs__item:dir(rtl)::before { transform:scaleX(-1); }',
  'callout': '.ghcn-callout { border-inline-start:3px solid currentColor; } .ghcn-callout__content a { color:inherit; text-decoration:underline; text-underline-offset:3px; }',
  pagination: '.ghcn-pagination__status { font-variant-numeric:tabular-nums; text-align:center; } .ghcn-pagination__side:dir(rtl) :is(svg,span[aria-hidden]) { transform:scaleX(-1); }',
  'account-card': '.ghcn-account-card__email { overflow-wrap:anywhere; } .ghcn-account-card [aria-busy] { cursor:progress; opacity:.75; }',
  'newsletter-form': '.gh-newsletter-form { container-type:inline-size; } @container(max-width:440px) { .gh-newsletter-form .gh-newsletter-fields { grid-template-columns:minmax(0,1fr); } }',
  hero: '.ghcn-hero__title { text-wrap:balance; } .ghcn-hero__form { flex-wrap:wrap; } .ghcn-hero__input { min-width:0; max-width:100%; }',
};

// Emit only rules used by this partial. Copied files can run without a shared JS runtime.
const { token, behavior } = require('./component-defaults');
const styles = require('./component-treatments');

function enhance(component) {
  const { name, files } = component;
  const markup = files.find(f => f.type === 'partial');
  const css = files.find(f => f.type === 'style');
  const root = name === 'code-copy' ? '.ghcn-code-block' : component.styleSlots.class[0];
  const rules = [`${root} { min-inline-size: 0; overflow-wrap: break-word; }`];
  if (/<(?:button|summary|a)\b/.test(markup.content) || name === 'code-copy') {
    const controls = ':is(button,summary,a.ghcn-button,a[class*="__btn"],a[class*="__cta"],a[class*="__action"])';
    const self = ['button','search-trigger','back-to-top'].includes(name);
    const target = self ? root : root + ' ' + controls;
    rules.push(`
${target}:where(:not(:disabled,[aria-disabled="true"])) {
  touch-action: manipulation;
  transition: background-color ${token('release')}, color ${token('release')}, border-color ${token('release')}, box-shadow ${token('release')}, opacity ${token('release')}, transform ${token('release')} ${token('ease-out')}, translate ${token('release')} ${token('ease-out')};
}
${target}:active:where(:not(:disabled,[aria-disabled="true"])) {
  translate: 0 1px;
  box-shadow: inset 0 1px 3px rgb(0 0 0 / .16);
  transition-duration: ${token('press')};
}
${target}:is(:disabled,[aria-disabled="true"]) { cursor: not-allowed; translate: none; }
@media (pointer: coarse) {
  ${target} { min-block-size: ${token('touch-size')}; min-inline-size: ${token('touch-size')}; }
}
@media (forced-colors: active) {
  ${target}:focus-visible { outline: 2px solid Highlight; }
  ${target}[aria-pressed="true"], ${target}[aria-selected="true"] { outline: 2px solid Highlight; outline-offset: -3px; }
}`);
  }
  if (/<(?:input|select|textarea)\b/.test(markup.content)) rules.push(`
@media (pointer: coarse) {
  ${root} :is(input:not([type="radio"],[type="checkbox"],[aria-hidden]),textarea,select) { font-size: 16px; min-height: ${token('touch-size')}; }
}`);
  if (markup.content.includes('data-members-form')) {
    markup.content = markup.content
      .replace(/(<button [^>]*type="submit"[^>]*>)([\s\S]*?)(<\/button>)/, '$1<span data-ghcn-idle>$2</span><span data-ghcn-wait>{{t "Sending…"}}</span>$3')
      .replace(/Check your inbox to confirm[^<]*/, '{{t "Check your inbox to confirm your subscription."}}{{#if showEmail}} <bdi data-ghcn-address></bdi>{{/if}}')
      .replace(/Please enter a valid email address\.|Enter a valid email\./, '{{t "Could not send the email. Please try again."}}')
      .replace('</form>', '  <button type="button" data-ghcn-change-email>{{t "Change email"}}</button>\n  </form>');
    const js = files.find(f => f.type === 'js');
    if (js) js.content += '\n' + behavior('signup');
    else files.push({name:name+'.js', type:'js', target:'assets/js/components/'+name+'.js',content:behavior('signup')});
    component.parameters ??= {};
    component.parameters.showEmail = {description:'Show the destination address after confirmation is sent.'};
    rules.push(`
${root} [data-members-form] button[type="submit"] { display:inline-grid; place-items:center; white-space:normal; }
${root} [data-ghcn-idle], ${root} [data-ghcn-wait] { grid-area:1/1; }
${root} form:not(.loading) [data-ghcn-wait], ${root} .loading [data-ghcn-idle] { visibility:hidden; }
${root} form[data-members-form]:not(.success) [data-ghcn-change-email],
${root} form[data-members-form].success :is([data-members-email],button[type="submit"],.ghcn-subscribe-bar__row) { display:none; }
${root} [data-ghcn-change-email] { color:inherit; font:inherit; background:none; border:none; text-decoration:underline; text-underline-offset:3px; cursor:pointer; }
${root} form[data-members-form] :is([data-members-success],[data-members-error]) { position:static; flex-basis:100%; flex-wrap:wrap; overflow-wrap:anywhere; }
${root} form.success [data-members-success], ${root} form.error [data-members-error] { display:flex; align-items:center; gap:6px; }
${root} form.success { display:flex; flex-wrap:wrap; align-items:center; justify-content:center; }
${root} form[data-members-form].loading button[type="submit"] { cursor: progress; opacity: .75; }
${root} [data-members-error] { overflow-wrap: anywhere; }
${root} [data-members-success] { color: var(--success, var(--foreground)); }
${root} form.success [data-members-success] { animation: ghcn-confirm ${token('enter')} ${token('ease-out')}; }
@keyframes ghcn-confirm { from { opacity: .2; translate: 0 3px; } }`);
  }
  if (['featured-posts','magazine-grid','related-posts','category-section'].includes(name)) rules.push(`
@media (hover: none) {
  ${root} img { transform: none !important; }
}`);
  if (styles[name]) rules.push(styles[name]);
  const extraReduced = [];
  let baseCss = css.content.trim().replace(
    /\n?@media\s*\(\s*prefers-reduced-motion:\s*reduce\s*\)\s*\{((?:[^{}]|\{[^{}]*\})*)\}/g,
    (_, inner) => {
      for (const rule of inner.match(/[^{}]+\{[^{}]*\}/g) || []) {
        const clean = rule.trim();
        if (/(?:background|::backdrop|::-webkit-|transform\s*:)/.test(clean)) extraReduced.push('  ' + clean);
      }
      return '';
    }
  ).trim();
  const combined = [baseCss, ...rules].join('\n');
  if (/<(?:button|a|input|select|textarea|summary)\b/.test(markup.content) || combined.includes('transition:') || combined.includes('animation:') || extraReduced.length) {
    if (['featured-posts','magazine-grid','related-posts','category-section','post-card','post-carousel'].includes(name)) {
      extraReduced.push(`  ${root} img { transform: none !important; }`);
    }
    if (name === 'social-links') {
      extraReduced.push('  .ghcn-social-links .ghcn-social-links__link:hover { transform: none !important; }');
    }
    if (combined.includes('::backdrop')) {
      extraReduced.push(`  ${root} dialog::backdrop { animation: none !important; }`);
    }
    const dedupExtra = [...new Set(extraReduced)].join('\n');
    rules.push(`
@media (prefers-reduced-motion: reduce) {
  ${root}, ${root} *, ${root} *::before, ${root} *::after, ${root}::before, ${root}::after {
    transition-duration: 0s !important; animation: none !important; scroll-behavior: auto !important; translate: none !important;
  }
  ${root} :is(img,svg):not([aria-checked]), ${root}:hover img { scale: none; }${dedupExtra ? '\n' + dedupExtra : ''}
}`);
  }
  css.content = [baseCss, ...rules].join('\n');
  // Large editorial images should follow the width of the publication.
  const large = ['hero','archive-header','featured-posts','magazine-grid'].includes(name);
  markup.content = markup.content.replace(/<img\b[^>]*?src="{{img_url (feature_image|coverImage|archiveImage|@site\.cover_image) size="(?:s|m|l|xl)"}}"[^>]*>/g, (tag, key) => {
    if (tag.includes('srcset=')) return tag;
    const sizes = name === 'post-card'
      ? '{{#if imageSizes}}{{imageSizes}}{{else}}{{#if lead}}(min-width: 1200px) 628px, (min-width: 820px) 54vw, 94vw{{else}}(min-width: 980px) 384px, (min-width: 640px) 46vw, 94vw{{/if}}{{/if}}'
      : large ? '(min-width: 1160px) 1152px, 94vw' : '(min-width: 900px) 384px, (min-width: 620px) 46vw, 94vw';
    return tag.replace('<img ', `<img sizes="${sizes}" srcset="{{img_url ${key} size="s"}} 400w, {{img_url ${key} size="m"}} 750w, {{img_url ${key} size="l"}} 1200w" `);
  });
  const options = {
    breadcrumbs:['sectionHref','sectionLabel','collectionHref','collectionLabel'],
    button:['pendingText'], 'account-card':['hideEmail'], 'alert':['actionText','actionHref','icon'], card:['titleHref'],
    'switch':['saveKey'], 'author-list':['compact','directoryHref'], 'tag-list':['limit'],
    'archive-header':['compact','showCount'], 'tag-grid':['showCount'], 'social-links':['showLabels'],
    'comments-section':['anchor'], 'issue-archive':['groupYears'], 'series-nav':['archiveHref','usePrimaryTag'],
    'post-card':['lead','imageSizes'], 'post-header':['credit','hideMeta','naturalImage','imageSizes'], 'member-cta':['readingHref'], separator:['decorative'],
    skeleton:['delayed','staticPlaceholder','decorative'], 'error-card':['retryHref'], 'empty-state':['reason'],
    'site-footer':['cookiePreferences','copyright'], 'featured-posts':['archiveHref'],
    input: ['errorText'], textarea: ['errorText', 'autoGrow', 'maxLength'],
    select: ['errorText','option1Value','option2Value','option3Value','selected'],
    avatar: ['initials'], 'faq-section': ['anchor1','anchor2','anchor3','anchor4'],
    'stat-strip': ['source','asOf'], timeline: ['item1ISO','item2ISO','item3ISO','item4ISO'],
    'feature-grid': ['item1Href','item2Href','item3Href'],
    'testimonial-grid': ['item1Href','item2Href','item3Href'],
    'logo-cloud': Array.from({length: 6}, (_, i) => 'logo' + (i+1) + 'Image')
  };
  for (const key of options[name] || []) {
    component.parameters ??= {};
    component.parameters[key] = key === 'selected' ? { description:'Initially selected option number.', options:['1','2','3'] }
      : { description: key === 'autoGrow' ? 'Boolean. Expand while typing.' : key.replace(/([A-Z0-9])/g, ' $1').trim() };
  }
  if (['input','textarea','select'].includes(name)) css.content += '\n.ghcn-field-error { color:var(--destructive); font-size:14px; } .ghcn-field-error:empty { display:none; }';
  if (name === 'empty-state') component.parameters.reason.options = ['empty','search','filtered'];
  if (name === 'author-list') component.description += ' Shows up to 100 authors. Use directoryHref for a full directory.';
  if (name === 'switch') component.parameters.saveKey.description = 'Dispatch ghcn:save on change. Register your save Promise with event.detail.waitUntil to enable pending and rollback.';
  const scripts = {
    breadcrumbs:'breadcrumbs', button:'button', 'account-card':'account-card','switch':'switch','issue-archive':'issue-archive','author-card':'author-card',
    'author-stack':'author-stack','tag-list':'tag-list','series-nav':'series-nav',
    'site-header':'site-header', 'tag-bar':'current-link', 'mobile-dock':'current-link',
    'avatar':'avatar', 'tooltip':'tooltip', 'faq-section':'faq-section',
    'input':'fields', 'textarea':'fields', 'select':'fields', 'contact-form':'contact-form'
  };
  if (scripts[name]) {
    const fileName = name + '.js';
    files.push({ name: fileName, type: 'js', target: 'assets/js/components/' + fileName, content: behavior(scripts[name]) });
  }
}
module.exports = { enhance };

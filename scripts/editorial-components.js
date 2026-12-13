const { applyStyleSlots } = require('./component-styling');
const { token, section, wideSection, sectionTitle, displayTitle, surface, cardTitle, focusWithin } = require('./component-defaults');

const choice = (key, values, fallback = 'default') => values
  .filter(value => value !== fallback)
  .reduceRight((otherwise, value) => `{{#match ${key} "${value}"}}${value}{{else}}${otherwise}{{/match}}`, fallback);

const sizes = ['sm', 'default', 'lg'];

function editorialComponent({ name, description, markup, css, slots, parameters, scripts = [], notes }) {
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
    gscan: { rules_satisfied: ['GS010-PJ-VALID'], notes: notes || 'Uses native Ghost content and site helpers.' }
  }, slots);
}

// 1. hero
const hero = editorialComponent({
  name: 'hero',
  description: 'Publication homepage hero with centered, split, editorial, and cover variants plus optional inline signup.',
  markup: `<section class="ghcn-hero" data-variant="${choice('variant', ['default', 'split', 'editorial', 'cover'])}" aria-label="{{#if heading}}{{heading}}{{else}}{{@site.title}}{{/if}}">
  <div class="ghcn-hero__inner ghcn-container">
    <div class="ghcn-hero__body">
      {{#if eyebrow}}<span class="ghcn-hero__eyebrow ghcn-badge">{{eyebrow}}</span>{{/if}}
      <h1 class="ghcn-hero__title">{{#if heading}}{{heading}}{{else}}{{@site.title}}{{/if}}</h1>
      {{#if description}}
      <p class="ghcn-hero__description">{{description}}</p>
      {{else}}{{#if @site.description}}
      <p class="ghcn-hero__description">{{@site.description}}</p>
      {{/if}}{{/if}}

      {{#if showSubscribe}}
      {{#if @site.members_enabled}}{{#unless @site.members_invite_only}}{{#if @site.allow_self_signup}}{{#unless @member}}
      {{#if @site.portal_signup_checkbox_required}}
      <a class="ghcn-button" href="#/portal/signup" data-portal="signup">Subscribe</a>
      {{else}}
      <form class="ghcn-hero__form" data-members-form="subscribe">
        <input class="ghcn-hero__input" data-members-email type="email" autocomplete="email" required aria-label="Email address" placeholder="you@example.com" />
        <button class="ghcn-button" type="submit">{{#if primaryText}}{{primaryText}}{{else}}Subscribe{{/if}}</button>
        <p class="ghcn-hero__msg ghcn-hero__msg--success" role="status" data-members-success>Check your inbox to confirm your subscription.</p>
        <p class="ghcn-hero__msg ghcn-hero__msg--error" role="alert" data-members-error>Please enter a valid email address.</p>
      </form>{{/if}}
      {{/unless}}{{/if}}{{/unless}}{{/if}}
      {{else}}
      <div class="ghcn-hero__actions">
        {{#if primaryText}}{{#match primaryPortal "signup"}}{{#if @site.members_enabled}}{{#if @member}}<a class="ghcn-button" href="#/portal/account" data-portal="account">My account</a>{{else}}{{#unless @site.members_invite_only}}{{#if @site.allow_self_signup}}<a class="ghcn-button" href="{{#if primaryHref}}{{primaryHref}}{{else}}#/portal/signup{{/if}}"{{#if primaryPortal}} data-portal="{{primaryPortal}}"{{/if}}>{{primaryText}}</a>{{else}}<a class="ghcn-button" href="#/portal/signin" data-portal="signin">Sign in</a>{{/if}}{{/unless}}{{/if}}{{/if}}{{else match primaryHref "#/portal/signup"}}{{#if @site.members_enabled}}{{#if @member}}<a class="ghcn-button" href="#/portal/account" data-portal="account">My account</a>{{else}}{{#unless @site.members_invite_only}}{{#if @site.allow_self_signup}}<a class="ghcn-button" href="{{#if primaryHref}}{{primaryHref}}{{else}}#/portal/signup{{/if}}"{{#if primaryPortal}} data-portal="{{primaryPortal}}"{{/if}}>{{primaryText}}</a>{{else}}<a class="ghcn-button" href="#/portal/signin" data-portal="signin">Sign in</a>{{/if}}{{/unless}}{{/if}}{{/if}}{{else if primaryHref}}<a class="ghcn-button" href="{{#if primaryHref}}{{primaryHref}}{{else}}#/portal/signup{{/if}}"{{#if primaryPortal}} data-portal="{{primaryPortal}}"{{/if}}>{{primaryText}}</a>{{else if primaryPortal}}<a class="ghcn-button" href="{{#if primaryHref}}{{primaryHref}}{{else}}#/portal/signup{{/if}}"{{#if primaryPortal}} data-portal="{{primaryPortal}}"{{/if}}>{{primaryText}}</a>{{else}}{{#if @site.members_enabled}}{{#if @member}}<a class="ghcn-button" href="#/portal/account" data-portal="account">My account</a>{{else}}{{#unless @site.members_invite_only}}{{#if @site.allow_self_signup}}<a class="ghcn-button" href="{{#if primaryHref}}{{primaryHref}}{{else}}#/portal/signup{{/if}}"{{#if primaryPortal}} data-portal="{{primaryPortal}}"{{/if}}>{{primaryText}}</a>{{else}}<a class="ghcn-button" href="#/portal/signin" data-portal="signin">Sign in</a>{{/if}}{{/unless}}{{/if}}{{/if}}{{/match}}{{/if}}
        {{#if secondaryText}}<a class="ghcn-button ghcn-button--outline" href="{{#if secondaryHref}}{{secondaryHref}}{{else}}/archive/{{/if}}">{{secondaryText}}</a>{{/if}}
      </div>
      {{/if}}
    </div>

    {{#if coverImage}}
    <figure class="ghcn-hero__media">
      <img class="ghcn-hero__image" src="{{img_url coverImage size="l"}}" alt="{{#if imageAlt}}{{imageAlt}}{{else}}{{@site.title}}{{/if}}" loading="eager" />
    </figure>
    {{else}}{{#if @site.cover_image}}
    <figure class="ghcn-hero__media">
      <img class="ghcn-hero__image" src="{{img_url @site.cover_image size="l"}}" alt="{{@site.title}}" loading="eager" />
    </figure>
    {{/if}}{{/if}}
  </div>
</section>`,
  css: `.ghcn-hero { box-sizing: border-box; width: 100%; padding-block: clamp(32px, 5vw, 60px); color: var(--foreground); font-family: inherit; font-size: ${token('text-body')}; line-height: 1.5; }
.ghcn-hero *, .ghcn-hero *::before, .ghcn-hero *::after { box-sizing: border-box; }
.ghcn-hero__inner { display: grid; gap: clamp(28px, 4.5vw, 56px); align-items: center; }
.ghcn-hero__body { display: flex; flex-direction: column; align-items: center; text-align: center; max-width: 760px; margin-inline: auto; }
.ghcn-hero__eyebrow { margin-bottom: 16px; display: inline-flex; align-items: center; font-size: 12px; font-weight: 700; letter-spacing: 0.08em; text-transform: uppercase; color: var(--muted-foreground); background: transparent; border: 0; padding: 0; }
.ghcn-hero__title { ${displayTitle} font-size: clamp(36px, 5.4vw, 62px); line-height: 1.05; letter-spacing: -0.04em; margin: 0; color: var(--foreground); }
.ghcn-hero__description { max-width: 54ch; margin: 18px 0 0; color: var(--muted-foreground); font-size: clamp(16.5px, 2vw, 20px); line-height: 1.58; }
.ghcn-hero__actions { display: flex; flex-wrap: wrap; align-items: center; justify-content: center; gap: 10px; margin-top: 28px; }
.ghcn-hero__actions:empty { display: none; }
.ghcn-hero__form { display: grid; grid-template-columns: minmax(0, 1fr) auto; gap: 6px; padding: 5px; width: min(100%, 460px); margin-top: 28px; border: 1px solid var(--input, var(--border)); border-radius: calc(${token('control-radius')} + 4px); background: var(--card, var(--background)); box-shadow: 0 4px 16px rgba(0, 0, 0, .06); }
.ghcn-hero__form:focus-within { border-color: var(--ring, var(--primary)); }
.ghcn-hero__input { min-width: 0; min-height: 40px; padding: 0 14px; border: 0; border-radius: ${token('control-radius')}; background: transparent; color: var(--foreground); font: inherit; font-size: 14.5px; outline: none; }
.ghcn-hero__msg { display: none; grid-column: 1 / -1; margin: 4px 8px 2px; font-size: ${token('text-meta')}; font-weight: 500; }
.ghcn-hero__form.success .ghcn-hero__msg--success { display: block; color: var(--success, #15803d); }
.ghcn-hero__form.error .ghcn-hero__msg--error { display: block; color: var(--destructive, #dc2626); }
.ghcn-hero__media { margin: 0; width: 100%; overflow: hidden; border-radius: calc(${token('panel-radius')} + 8px); border: 1px solid color-mix(in srgb, var(--border) 75%, transparent); background: var(--muted); box-shadow: 0 16px 40px rgba(0, 0, 0, .08); }
.ghcn-hero__image { display: block; width: 100%; aspect-ratio: 16 / 10; object-fit: cover; }

/* Split: left text + right artwork on desktop */
.ghcn-hero:where([data-variant="split"]) .ghcn-hero__body { align-items: flex-start; text-align: left; margin-inline: 0; }
.ghcn-hero:where([data-variant="split"]) .ghcn-hero__actions { justify-content: flex-start; }
@media (min-width: 860px) {
  .ghcn-hero:where([data-variant="split"]) .ghcn-hero__inner { grid-template-columns: minmax(0, 1.05fr) minmax(0, 0.95fr); }
  .ghcn-hero:where([data-variant="split"]) .ghcn-hero__image { aspect-ratio: 4 / 3; }
}

/* Editorial: left-aligned typography with clean bottom rule */
.ghcn-hero:where([data-variant="editorial"]) { border-bottom: 1px solid var(--border); padding-block: clamp(36px, 5vw, 60px); }
.ghcn-hero:where([data-variant="editorial"]) .ghcn-hero__body { align-items: flex-start; text-align: left; margin-inline: 0; max-width: 820px; }
.ghcn-hero:where([data-variant="editorial"]) .ghcn-hero__actions { justify-content: flex-start; }

/* Cover: elevated bordered banner surface */
.ghcn-hero:where([data-variant="cover"]) { padding-block: clamp(20px, 4vw, 36px); }
.ghcn-hero:where([data-variant="cover"]) .ghcn-hero__inner { ${surface} border-radius: calc(${token('panel-radius')} + 8px); padding: clamp(28px, 5vw, 56px); background: var(--card); }

@media (max-width: 480px) {
  .ghcn-hero__form { grid-template-columns: 1fr; }
}
${focusWithin('.ghcn-hero')}
`,
  slots: { class: ['ghcn-hero'], titleClass: ['ghcn-hero__title'], descriptionClass: ['ghcn-hero__description'], buttonClass: ['ghcn-button'], imageClass: ['ghcn-hero__image'] },
  parameters: {
    variant: { description: 'Hero layout style.', options: ['default', 'split', 'editorial', 'cover'], default: 'default' },
    eyebrow: { description: 'Optional badge label above the heading.' },
    heading: { description: 'Hero headline; defaults to @site.title.' },
    description: { description: 'Introductory copy; defaults to @site.description.' },
    primaryText: { description: 'Primary button label (or subscribe button label when showSubscribe=true).' },
    primaryHref: { description: 'Trusted URL for the primary button.' },
    primaryPortal: { description: 'Optional Ghost Portal trigger on primary button (for example: signup).' },
    secondaryText: { description: 'Optional secondary outline button label.' },
    secondaryHref: { description: 'Optional trusted URL for the secondary button.' },
    showSubscribe: { description: 'Boolean. Render an inline Ghost members signup form instead of CTA buttons.' },
    coverImage: { description: 'Optional image URL; falls back to @site.cover_image.' },
    imageAlt: { description: 'Alternative text for the cover image.' }
  }
});

// 2. post-list
const postList = editorialComponent({
  name: 'post-list',
  description: 'Compact editorial post list for newsletter archives, feeds, and sidebars.',
  markup: `{{#if posts}}
<section class="ghcn-post-list" data-variant="${choice('variant', ['default', 'compact', 'bordered', 'minimal'])}" aria-label="{{#if heading}}{{heading}}{{else}}Posts{{/if}}">
  {{#if heading}}<h2 class="ghcn-post-list__heading">{{heading}}</h2>{{/if}}
  <div class="ghcn-post-list__items" data-ghcn-feed>
    {{#foreach posts}}
    <article class="ghcn-post-list__item">
      {{#if ghostcnStyles.showImage}}{{#if feature_image}}
      <a class="ghcn-post-list__thumb" href="{{url}}" tabindex="-1" aria-hidden="true">
        <img src="{{img_url feature_image size="s"}}" alt="" loading="lazy" />
      </a>
      {{/if}}{{/if}}
      <div class="ghcn-post-list__body">
        <div class="ghcn-post-list__meta">
          <time datetime="{{date format="YYYY-MM-DD"}}">{{date format="D MMM YYYY"}}</time>
          {{#if primary_tag}}<span aria-hidden="true">&bull;</span><a class="ghcn-post-list__tag" href="{{primary_tag.url}}">{{primary_tag.name}}</a>{{/if}}
          <span aria-hidden="true">&bull;</span>
          <span>{{reading_time}}</span>
        </div>
        <h3 class="ghcn-post-list__title"><a href="{{url}}">{{title}}</a></h3>
        {{#if excerpt}}<p class="ghcn-post-list__excerpt">{{excerpt words="24"}}</p>{{/if}}
      </div>
      <a class="ghcn-post-list__arrow" href="{{url}}" tabindex="-1" aria-hidden="true">&rarr;</a>
    </article>
    {{/foreach}}
  </div>
</section>
{{else}}{{#if emptyText}}<section class="ghcn-post-list"><p class="ghcn-post-list__empty">{{emptyText}}</p></section>{{/if}}{{/if}}`,
  css: `.ghcn-post-list { ${section} width: min(100% - 32px, 820px); margin-inline: auto; }
.ghcn-post-list *, .ghcn-post-list *::before, .ghcn-post-list *::after { box-sizing: border-box; }
.ghcn-post-list__heading { ${sectionTitle} margin: 0 0 ${token('section-gap')}; }
.ghcn-post-list__items { display: grid; }
.ghcn-post-list__item { display: flex; align-items: flex-start; gap: 18px; padding-block: 20px; border-bottom: 1px solid var(--border); transition: background-color 150ms ease, border-color 150ms ease; }
.ghcn-post-list__item:first-child { border-top: 1px solid var(--border); }
.ghcn-post-list__thumb { flex: 0 0 112px; aspect-ratio: 16 / 10; border-radius: ${token('control-radius')}; overflow: hidden; background: var(--muted); border: 1px solid var(--border); }
.ghcn-post-list__thumb img { display: block; width: 100%; height: 100%; object-fit: cover; }
.ghcn-post-list__body { min-width: 0; flex: 1; }
.ghcn-post-list__meta { display: flex; flex-wrap: wrap; align-items: center; gap: 6px; margin-bottom: 6px; color: var(--muted-foreground); font-size: ${token('text-meta')}; font-variant-numeric: tabular-nums; }
.ghcn-post-list__tag { color: var(--foreground); font-weight: 600; text-decoration: none; }
.ghcn-post-list__tag:hover { text-decoration: underline; text-underline-offset: 3px; }
.ghcn-post-list__title { ${cardTitle} margin: 0; }
.ghcn-post-list__title a { color: inherit; text-decoration: none; }
.ghcn-post-list__title a:hover { text-decoration: underline; text-underline-offset: 3px; }
.ghcn-post-list__excerpt { margin: 6px 0 0; color: var(--muted-foreground); font-size: ${token('text-small')}; line-height: 1.55; }
.ghcn-post-list__arrow { flex: 0 0 auto; align-self: center; color: var(--muted-foreground); text-decoration: none; font-size: 18px; transition: transform 160ms ease, color 160ms ease; }
.ghcn-post-list__item:has(.ghcn-post-list__title a:is(:hover,:focus-visible)) .ghcn-post-list__arrow { translate: var(--ghcn-direction,2px) 0; color: var(--foreground); }
.ghcn-post-list__empty { color: var(--muted-foreground); }

/* Compact: hide excerpts and tighten row rhythm */
.ghcn-post-list:where([data-variant="compact"]) .ghcn-post-list__item { padding-block: 13px; align-items: center; }
.ghcn-post-list:where([data-variant="compact"]) .ghcn-post-list__excerpt { display: none; }
.ghcn-post-list:where([data-variant="compact"]) .ghcn-post-list__title { font-size: 16px; }

/* Bordered: individual elevated surface rows */
.ghcn-post-list:where([data-variant="bordered"]) .ghcn-post-list__items { gap: 12px; }
.ghcn-post-list:where([data-variant="bordered"]) .ghcn-post-list__item { ${surface} padding: 18px 20px; }
.ghcn-post-list:where([data-variant="bordered"]) .ghcn-post-list__item:hover { border-color: color-mix(in srgb, var(--foreground) 22%, var(--border)); }

/* Minimal: clean date-left archive layout without arrows */
.ghcn-post-list:where([data-variant="minimal"]) .ghcn-post-list__excerpt,
.ghcn-post-list:where([data-variant="minimal"]) .ghcn-post-list__arrow { display: none; }
.ghcn-post-list:where([data-variant="minimal"]) .ghcn-post-list__item { padding-block: 12px; border-color: color-mix(in srgb, var(--border) 60%, transparent); }

@media (max-width: 560px) {
  .ghcn-post-list__thumb { flex-basis: 84px; }
  .ghcn-post-list__arrow { display: none; }
}
${focusWithin('.ghcn-post-list')}
@media (prefers-reduced-motion: reduce) { .ghcn-post-list__item, .ghcn-post-list__arrow { transition: none; transform: none; } }
`,
  slots: { class: ['ghcn-post-list'], titleClass: ['ghcn-post-list__heading'], itemClass: ['ghcn-post-list__item'], postTitleClass: ['ghcn-post-list__title'] },
  parameters: {
    variant: { description: 'Feed layout treatment.', options: ['default', 'compact', 'bordered', 'minimal'], default: 'default' },
    heading: { description: 'Optional section heading.' },
    showImage: { description: 'Boolean. Show feature image thumbnails beside each post.' },
    emptyText: { description: 'Optional message when no posts are available.' }
  }
});

// 3. author-stack
const authorStack = editorialComponent({
  name: 'author-stack',
  description: 'Overlapping multi-author avatar stack with linked names and optional date/reading time.',
  markup: `<div class="ghcn-author-stack" data-variant="${choice('variant', ['default', 'compact'])}" data-size="${choice('size', sizes)}">
  <div class="ghcn-author-stack__avatars" aria-hidden="true">
    {{#if authors}}
      {{#foreach authors}}
        <span class="ghcn-author-stack__avatar">
          {{#if profile_image}}<img src="{{img_url profile_image size="xs"}}" alt="" loading="lazy" />{{else}}<span>{{name.[0]}}</span>{{/if}}
        </span>
      {{/foreach}}
    {{else}}{{#primary_author}}
      <span class="ghcn-author-stack__avatar">
        {{#if profile_image}}<img src="{{img_url profile_image size="xs"}}" alt="" loading="lazy" />{{else}}<span>{{name.[0]}}</span>{{/if}}
      </span>
    {{/primary_author}}{{/if}}
  </div>
  <div class="ghcn-author-stack__info">
    <div class="ghcn-author-stack__names">
      {{#if authors}}
        {{#foreach authors}}<a href="{{url}}">{{name}}</a>{{#unless @last}}<span class="ghcn-author-stack__sep">, </span>{{/unless}}{{/foreach}}
      {{else}}{{#primary_author}}
        <a href="{{url}}">{{name}}</a>
      {{/primary_author}}{{/if}}
    </div>
    {{#unless hideMeta}}
    <div class="ghcn-author-stack__meta">
      <time datetime="{{date format="YYYY-MM-DD"}}">{{date format="D MMM YYYY"}}</time>
      <span aria-hidden="true">&bull;</span>
      <span>{{reading_time}}</span>
    </div>
    {{/unless}}
  </div>
</div>`,
  css: `.ghcn-author-stack { box-sizing: border-box; display: inline-flex; align-items: center; gap: 12px; color: var(--foreground); font-family: inherit; font-size: ${token('text-small')}; line-height: 1.35; }
.ghcn-author-stack *, .ghcn-author-stack *::before, .ghcn-author-stack *::after { box-sizing: border-box; }
.ghcn-author-stack__avatars { display: inline-flex; align-items: center; }
.ghcn-author-stack__avatar { display: inline-flex; align-items: center; justify-content: center; width: 38px; height: 38px; border-radius: 9999px; border: 2px solid var(--background); background: var(--secondary); color: var(--secondary-foreground); font-size: 13px; font-weight: 700; text-transform: uppercase; overflow: hidden; box-shadow: 0 0 0 1px var(--border); }
.ghcn-author-stack__avatar + .ghcn-author-stack__avatar { margin-left: -10px; }
.ghcn-author-stack__avatar img { display: block; width: 100%; height: 100%; object-fit: cover; }
.ghcn-author-stack:where([data-size="sm"]) .ghcn-author-stack__avatar { width: 28px; height: 28px; font-size: 11px; }
.ghcn-author-stack:where([data-size="sm"]) .ghcn-author-stack__avatar + .ghcn-author-stack__avatar { margin-left: -8px; }
.ghcn-author-stack:where([data-size="lg"]) .ghcn-author-stack__avatar { width: 46px; height: 46px; font-size: 15px; }
.ghcn-author-stack__info { display: grid; gap: 2px; min-width: 0; }
.ghcn-author-stack__names { font-weight: 600; color: var(--foreground); }
.ghcn-author-stack__names a { color: inherit; text-decoration: none; }
.ghcn-author-stack__names a:hover { text-decoration: underline; text-underline-offset: 3px; }
.ghcn-author-stack__meta { display: flex; flex-wrap: wrap; align-items: center; gap: 6px; color: var(--muted-foreground); font-size: ${token('text-meta')}; }
.ghcn-author-stack:where([data-variant="compact"]) .ghcn-author-stack__info { display: flex; flex-wrap: wrap; align-items: center; gap: 6px 10px; }
${focusWithin('.ghcn-author-stack')}
`,
  slots: { class: ['ghcn-author-stack'], avatarClass: ['ghcn-author-stack__avatar'], namesClass: ['ghcn-author-stack__names'], metaClass: ['ghcn-author-stack__meta'] },
  parameters: {
    variant: { description: 'Stacked info or single-line compact byline.', options: ['default', 'compact'], default: 'default' },
    size: { description: 'Avatar size.', options: sizes, default: 'default' },
    hideMeta: { description: 'Boolean. Hide date and reading time.' }
  }
});

// 4. code-copy
const codeCopyScript = `/* ghostcn code-copy: injects language label and accessible copy button onto <pre><code> blocks. */
(() => {
  function init() {
    document.querySelectorAll('[data-ghcn-code-copy]').forEach(marker => {
      if (marker.dataset.ghcnCodeCopyReady) return;
      marker.dataset.ghcnCodeCopyReady = 'true';
      const variant = marker.dataset.variant || 'default';
      let scope = document;
      try {
        const sel = marker.dataset.contentSelector || '.ghcn-article-content';
        const target = marker.parentElement?.querySelector(sel) || document.querySelector(sel);
        if (target) scope = target;
      } catch {}
      scope.querySelectorAll('pre').forEach(pre => {
        if (pre.closest('.ghcn-code-block')) return;
        const code = pre.querySelector('code');
        if (!code) return;
        const wrapper = document.createElement('div');
        wrapper.className = 'ghcn-code-block';
        wrapper.dataset.variant = variant;
        const bar = document.createElement('div');
        bar.className = 'ghcn-code-block__bar';
        const langMatch = (code.className || '').match(/language-([a-z0-9+#-]+)/i);
        const lang = document.createElement('span');
        lang.className = 'ghcn-code-block__lang';
        lang.textContent = langMatch ? langMatch[1].toUpperCase() : 'CODE';
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'ghcn-code-block__copy';
        btn.textContent = 'Copy';
        btn.setAttribute('aria-label', 'Copy code');
        const feedback = document.createElement('span');
        feedback.setAttribute('role','status');
        let timer;
        btn.addEventListener('click', async () => {
          try {
            clearTimeout(timer);
            await navigator.clipboard.writeText(code.textContent || '');
            btn.textContent = 'Copied';
            feedback.textContent = 'Code copied.';
            feedback.className = 'ghcn-sr-only';
            btn.dataset.copied = 'true';
            timer = setTimeout(() => { btn.textContent = 'Copy'; feedback.textContent = ''; delete btn.dataset.copied; }, 1800);
          } catch {
            btn.textContent = 'Retry';
            delete btn.dataset.copied;
            const range = document.createRange();
            range.selectNodeContents(code);
            window.getSelection().removeAllRanges();
            window.getSelection().addRange(range);
            feedback.className = '';
            feedback.textContent = 'Selected. Use Copy.';
          }
        });
        bar.append(lang, feedback, btn);
        pre.parentNode.insertBefore(wrapper, pre);
        wrapper.append(bar, pre);
      });
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init, { once: true });
  else init();
})();`;

const codeCopy = editorialComponent({
  name: 'code-copy',
  description: 'Progressive-enhancement copy button and language header automatically added to Ghost post code blocks.',
  markup: `<div class="ghcn-code-copy-hook" data-ghcn-code-copy data-variant="${choice('variant', ['default', 'minimal'])}" data-content-selector="{{#if contentSelector}}{{contentSelector}}{{else}}.ghcn-article-content{{/if}}" hidden></div>`,
  css: `.ghcn-code-block { box-sizing: border-box; position: relative; margin-block: 24px; border: 1px solid var(--border); border-radius: ${token('panel-radius')}; overflow: hidden; background: var(--card); color: var(--card-foreground); font-family: inherit; }
.ghcn-code-block *, .ghcn-code-block *::before, .ghcn-code-block *::after { box-sizing: border-box; }
.ghcn-code-block__bar { display: flex; align-items: center; justify-content: space-between; gap: 12px; padding: 8px 14px; border-bottom: 1px solid var(--border); background: var(--secondary); font-size: 12px; }
.ghcn-code-block__lang { font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace; font-weight: 600; letter-spacing: 0.05em; color: var(--muted-foreground); }
.ghcn-code-block__copy { display: inline-flex; align-items: center; gap: 6px; padding: 4px 10px; border: 1px solid var(--border); border-radius: ${token('control-radius')}; background: var(--background); color: var(--foreground); font: inherit; font-size: 12px; font-weight: 600; cursor: pointer; transition: background-color 150ms ease, border-color 150ms ease; }
.ghcn-code-block__copy:hover { background: var(--muted); }
.ghcn-code-block__copy[data-copied="true"] { border-color: var(--primary); color: var(--primary); }
.ghcn-code-block pre { margin: 0; padding: 16px; overflow-x: auto; font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace; font-size: 13.5px; line-height: 1.6; background: transparent; color: inherit; }
.ghcn-code-block:where([data-variant="minimal"]) .ghcn-code-block__bar { position: absolute; top: 8px; right: 8px; padding: 0; border: 0; background: transparent; }
.ghcn-code-block:where([data-variant="minimal"]) .ghcn-code-block__lang { display: none; }
${focusWithin('.ghcn-code-block')}
@media (prefers-reduced-motion: reduce) { .ghcn-code-block__copy { transition: none; } }
`,
  slots: { class: ['ghcn-code-copy-hook'] },
  parameters: {
    variant: { description: 'Header bar with language pill (default) or floating copy button (minimal).', options: ['default', 'minimal'], default: 'default' },
    contentSelector: { description: 'CSS selector for the article container whose <pre><code> blocks are enhanced.', default: '.ghcn-article-content' }
  },
  scripts: [{ name: 'code-copy.js', type: 'js', target: 'assets/js/components/code-copy.js', content: codeCopyScript }],
  notes: 'Progressively enhances Ghost code cards with copy feedback; zero dependencies.'
});

// 5. image-lightbox
const lightboxScript = `/* ghostcn image-lightbox: click-to-zoom native <dialog> viewer for Ghost Koenig image/gallery cards. */
(() => {
  function init() {
    document.querySelectorAll('[data-ghcn-lightbox]').forEach(root => {
      if (root.dataset.ghcnLightboxReady) return;
      const modal = root.querySelector('dialog');
      const stageImg = root.querySelector('[data-lightbox-img]');
      const captionEl = root.querySelector('[data-lightbox-caption]');
      const counterEl = root.querySelector('[data-lightbox-counter]');
      const prevBtn = root.querySelector('[data-lightbox-prev]');
      const nextBtn = root.querySelector('[data-lightbox-next]');
      if (!modal || !stageImg) return;
      root.dataset.ghcnLightboxReady = 'true';

      let scope = document;
      try {
        const target = document.querySelector(root.dataset.contentSelector || '.ghcn-article-content');
        if (target) scope = target;
      } catch {}

      const images = [...scope.querySelectorAll('.kg-image-card img, .kg-gallery-card img, [data-ghcn-zoomable]')].filter(img => !img.closest('a'));
      if (!images.length) return;
      let current = 0;

      const show = index => {
        current = ((index % images.length) + images.length) % images.length;
        const img = images[current];
        stageImg.src = img.currentSrc || img.src;
        stageImg.sizes = '95vw';
        stageImg.srcset = img.srcset;
        stageImg.alt = img.alt || '';
        const fig = img.closest('figure');
        const cap = fig?.querySelector('figcaption')?.textContent?.trim() || img.alt || '';
        if (captionEl) captionEl.textContent = cap;
        if (counterEl) counterEl.textContent = images.length > 1 ? (current + 1) + ' / ' + images.length : '';
        if (prevBtn) prevBtn.hidden = images.length < 2;
        if (nextBtn) nextBtn.hidden = images.length < 2;
      };

      images.forEach((img, index) => {
        img.classList.add('ghcn-lightbox-trigger');
        img.setAttribute('tabindex', '0');
        img.setAttribute('role', 'button');
        img.setAttribute('aria-label', (img.alt ? img.alt + ' — ' : '') + 'Zoom image');
        const open = () => {
          show(index);
          if (typeof modal.showModal === 'function') modal.showModal();
          else modal.setAttribute('open', '');
        };
        img.addEventListener('click', open);
        img.addEventListener('keydown', event => {
          if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); open(); }
        });
      });

      root.querySelector('[data-lightbox-close]')?.addEventListener('click', () => modal.close());
      prevBtn?.addEventListener('click', () => show(current - 1));
      nextBtn?.addEventListener('click', () => show(current + 1));
      modal.addEventListener('click', event => { if (event.target === modal) modal.close(); });
      let origin;
      modal.addEventListener('touchstart', event => {
        origin = event.touches.length === 1 ? event.touches[0] : null;
      }, { passive: true });
      modal.addEventListener('touchend', event => {
        if (!origin || images.length < 2) return;
        const end = event.changedTouches[0];
        const dx = end.clientX - origin.clientX;
        if (Math.abs(dx) > Math.max(50, 2 * Math.abs(end.clientY - origin.clientY))) show(current + (dx < 0 ? 1 : -1));
        origin = null;
      }, { passive: true });
      modal.addEventListener('keydown', event => {
        if (event.key === 'ArrowLeft' && images.length > 1) { event.preventDefault(); show(current - 1); }
        else if (event.key === 'ArrowRight' && images.length > 1) { event.preventDefault(); show(current + 1); }
      });
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init, { once: true });
  else init();
})();`;

const imageLightbox = editorialComponent({
  name: 'image-lightbox',
  description: 'Zero-dependency zoom lightbox for Ghost Koenig image and gallery cards with keyboard navigation.',
  markup: `<div class="ghcn-lightbox" data-ghcn-lightbox data-content-selector="{{#if contentSelector}}{{contentSelector}}{{else}}.ghcn-article-content{{/if}}">
  <dialog class="ghcn-lightbox__dialog" aria-label="Image viewer">
    <div class="ghcn-lightbox__frame">
      <div class="ghcn-lightbox__toolbar">
        <span class="ghcn-lightbox__counter" data-lightbox-counter></span>
        <button type="button" class="ghcn-lightbox__btn" data-lightbox-close aria-label="Close image viewer">
          <svg aria-hidden="true" viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round"><path d="M4 4l8 8M12 4l-8 8"/></svg>
        </button>
      </div>
      <div class="ghcn-lightbox__stage">
        <button type="button" class="ghcn-lightbox__btn ghcn-lightbox__nav" data-lightbox-prev aria-label="Previous image" hidden>&larr;</button>
        <img class="ghcn-lightbox__img" data-lightbox-img alt="" />
        <button type="button" class="ghcn-lightbox__btn ghcn-lightbox__nav" data-lightbox-next aria-label="Next image" hidden>&rarr;</button>
      </div>
      <p class="ghcn-lightbox__caption" data-lightbox-caption></p>
    </div>
  </dialog>
</div>`,
  css: `.ghcn-lightbox-trigger { cursor: zoom-in; transition: opacity 150ms ease; }
.ghcn-lightbox-trigger:hover { opacity: 0.94; }
.ghcn-lightbox__dialog { padding: 16px; border: 0; background: transparent; max-width: min(100vw - 32px, 1100px); max-height: calc(100dvh - 32px); width: 100%; overflow: visible; color: #fafafa; }
.ghcn-lightbox__dialog::backdrop { background: rgba(10, 10, 10, 0.86); backdrop-filter: blur(4px); }
.ghcn-lightbox__frame { display: grid; gap: 12px; justify-items: center; }
.ghcn-lightbox__toolbar { width: 100%; display: flex; align-items: center; justify-content: space-between; gap: 12px; }
.ghcn-lightbox__counter { font-size: 13px; color: #d4d4d8; font-variant-numeric: tabular-nums; }
.ghcn-lightbox__stage { display: flex; align-items: center; justify-content: center; gap: 12px; width: 100%; }
.ghcn-lightbox__img { display: block; max-width: 100%; max-height: 76dvh; border-radius: ${token('panel-radius')}; object-fit: contain; box-shadow: 0 24px 64px rgba(0, 0, 0, 0.45); }
.ghcn-lightbox__btn { display: inline-flex; align-items: center; justify-content: center; width: 38px; height: 38px; flex: 0 0 auto; border: 1px solid rgba(255, 255, 255, 0.2); border-radius: 9999px; background: rgba(24, 24, 27, 0.8); color: #fafafa; font: inherit; font-size: 16px; cursor: pointer; }
.ghcn-lightbox__btn[hidden] { display: none; }
.ghcn-lightbox__btn:hover { background: rgba(255, 255, 255, 0.16); }
.ghcn-lightbox__caption { margin: 0; max-width: 64ch; text-align: center; font-size: 13px; color: #d4d4d8; }
.ghcn-lightbox__caption:empty { display: none; }
${focusWithin('.ghcn-lightbox')}
`,
  slots: { class: ['ghcn-lightbox'] },
  parameters: {
    contentSelector: { description: 'CSS selector containing Ghost Koenig image/gallery cards.', default: '.ghcn-article-content' }
  },
  scripts: [{ name: 'image-lightbox.js', type: 'js', target: 'assets/js/components/image-lightbox.js', content: lightboxScript }],
  notes: 'Uses native <dialog> element and enhances unlinked .kg-image-card and .kg-gallery-card images.'
});

// 6. back-to-top
const backToTopScript = `/* ghostcn back-to-top: reveals after scroll threshold and scrolls smoothly respecting reduced motion. */
(() => {
  function init() {
    const buttons = [...document.querySelectorAll('[data-ghcn-back-to-top]')].filter(btn => !btn.dataset.ghcnTopReady);
    if (!buttons.length) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    buttons.forEach(btn => {
      btn.dataset.ghcnTopReady = 'true';
      btn.addEventListener('click', () => {
        const start = document.querySelector('#main-content,main,h1');
          if (start) {
            if (!start.hasAttribute('tabindex')) start.tabIndex = -1;
            start.focus({ preventScroll: true });
          }
          window.scrollTo({ top: 0, behavior: reduced.matches ? 'instant' : 'smooth' });
      });
    });
    const update = () => {
      const y = window.scrollY || document.documentElement.scrollTop || 0;
      buttons.forEach(btn => {
        if (btn.dataset.alwaysVisible === 'true') { btn.hidden = false; return; }
        const threshold = Number(btn.dataset.threshold) || 320;
        btn.hidden = y < threshold;
      });
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init, { once: true });
  else init();
})();`;

const backToTop = editorialComponent({
  name: 'back-to-top',
  description: 'Scroll-to-top button that reveals after scrolling past the hero and respects prefers-reduced-motion.',
  markup: `<button type="button" class="ghcn-back-to-top" data-ghcn-back-to-top data-variant="${choice('variant', ['default', 'outline', 'pill'])}" data-size="${choice('size', sizes)}" data-threshold="{{#if threshold}}{{threshold}}{{else}}320{{/if}}"{{#if alwaysVisible}} data-always-visible="true"{{else}} hidden{{/if}} aria-label="{{#if label}}{{label}}{{else}}Back to top{{/if}}">
  <svg aria-hidden="true" viewBox="0 0 20 20" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><path d="M10 15.5V4.5M5.5 9 10 4.5 14.5 9"/></svg>
  {{#if showLabel}}<span class="ghcn-back-to-top__label">{{#if label}}{{label}}{{else}}Top{{/if}}</span>{{/if}}
</button>`,
  css: `.ghcn-back-to-top { box-sizing: border-box; position: fixed; right: 20px; bottom: 20px; z-index: 35; display: inline-flex; align-items: center; justify-content: center; gap: 6px; min-width: 42px; height: 42px; padding: 0 12px; border: 1px solid transparent; border-radius: ${token('control-radius')}; background: var(--primary); color: var(--primary-foreground); font-family: inherit; font-size: ${token('text-small')}; font-weight: 600; cursor: pointer; box-shadow: 0 8px 20px rgba(0, 0, 0, 0.14); transition: opacity 150ms ease, transform 150ms ease, background-color 150ms ease; }
.ghcn-back-to-top[hidden] { display: none; }
.ghcn-back-to-top:hover { opacity: 0.92; transform: translateY(-2px); }
.ghcn-back-to-top:where([data-always-visible="true"]) { position: static; }
.ghcn-back-to-top:where([data-size="sm"]) { min-width: 34px; height: 34px; padding: 0 9px; font-size: 12px; }
.ghcn-back-to-top:where([data-size="lg"]) { min-width: 48px; height: 48px; padding: 0 16px; font-size: 15px; }
.ghcn-back-to-top:where([data-variant="outline"]) { background: var(--card); color: var(--foreground); border-color: var(--border); }
.ghcn-back-to-top:where([data-variant="outline"]):hover { background: var(--muted); opacity: 1; }
.ghcn-back-to-top:where([data-variant="pill"]) { border-radius: 9999px; background: var(--card); color: var(--foreground); border-color: var(--border); }
.ghcn-back-to-top:where([data-variant="pill"]):hover { background: var(--muted); opacity: 1; }
${focusWithin('.ghcn-back-to-top')}
@media (prefers-reduced-motion: reduce) { .ghcn-back-to-top { transition: none; } .ghcn-back-to-top:hover { transform: none; } }
`,
  slots: { class: ['ghcn-back-to-top'] },
  parameters: {
    variant: { description: 'Surface and shape style.', options: ['default', 'outline', 'pill'], default: 'default' },
    size: { description: 'Button scale.', options: sizes, default: 'default' },
    label: { description: 'Accessible name (and visible text when showLabel=true).', default: 'Back to top' },
    showLabel: { description: 'Boolean. Display the text label beside the arrow.' },
    threshold: { description: 'Scroll depth in pixels before showing the fixed button.', default: '320' },
    alwaysVisible: { description: 'Boolean. Render inline and always visible (useful in footers and previews).' }
  },
  scripts: [{ name: 'back-to-top.js', type: 'js', target: 'assets/js/components/back-to-top.js', content: backToTopScript }]
});

// 7. reading-meta
const readingMeta = editorialComponent({
  name: 'reading-meta',
  description: 'Reusable post metadata row with author, date, reading time, and optional tag or comment count.',
  markup: `<div class="ghcn-reading-meta" data-variant="${choice('variant', ['default', 'compact', 'pill'])}">
  {{#primary_author}}
  <a class="ghcn-reading-meta__author" href="{{url}}">
    {{#if profile_image}}<img class="ghcn-reading-meta__avatar" src="{{img_url profile_image size="xs"}}" alt="" loading="lazy" />{{else}}<span class="ghcn-reading-meta__avatar ghcn-reading-meta__avatar--fallback" aria-hidden="true">{{name.[0]}}</span>{{/if}}
    <span>{{name}}</span>
  </a>
  <span class="ghcn-reading-meta__sep" aria-hidden="true">&bull;</span>
  {{/primary_author}}
  <time class="ghcn-reading-meta__date" datetime="{{date format="YYYY-MM-DD"}}">{{date format="D MMM YYYY"}}</time>
  <span class="ghcn-reading-meta__sep" aria-hidden="true">&bull;</span>
  <span class="ghcn-reading-meta__time">{{reading_time}}</span>
  {{#if primary_tag}}
  <span class="ghcn-reading-meta__sep" aria-hidden="true">&bull;</span>
  <a class="ghcn-reading-meta__tag" href="{{primary_tag.url}}">{{primary_tag.name}}</a>
  {{/if}}
  {{#if @site.comments_enabled}}{{#if comments}}
  <span class="ghcn-reading-meta__sep" aria-hidden="true">&bull;</span>
  <span class="ghcn-reading-meta__comments">{{comment_count empty="0 comments" singular="1 comment" plural="% comments"}}</span>
  {{/if}}{{/if}}
</div>`,
  css: `.ghcn-reading-meta { box-sizing: border-box; display: flex; flex-wrap: wrap; align-items: center; gap: 6px 10px; color: var(--muted-foreground); font-family: inherit; font-size: ${token('text-meta')}; line-height: 1.4; font-variant-numeric: tabular-nums; }
.ghcn-reading-meta *, .ghcn-reading-meta *::before, .ghcn-reading-meta *::after { box-sizing: border-box; }
.ghcn-reading-meta:where([data-variant="compact"]) { font-size: 12px; gap: 4px 8px; }
.ghcn-reading-meta:where([data-variant="pill"]) { display: inline-flex; padding: 6px 14px; border: 1px solid var(--border); border-radius: 9999px; background: var(--card); }
.ghcn-reading-meta__author { display: inline-flex; align-items: center; gap: 8px; color: var(--foreground); font-weight: 600; text-decoration: none; }
.ghcn-reading-meta__author:hover { text-decoration: underline; text-underline-offset: 3px; }
.ghcn-reading-meta__avatar { width: 24px; height: 24px; border-radius: 9999px; object-fit: cover; flex: 0 0 auto; }
.ghcn-reading-meta__avatar--fallback { display: inline-flex; align-items: center; justify-content: center; background: var(--secondary); color: var(--secondary-foreground); font-size: 11px; font-weight: 700; text-transform: uppercase; border: 1px solid var(--border); }
.ghcn-reading-meta:where([data-variant="compact"]) .ghcn-reading-meta__avatar { display: none; }
.ghcn-reading-meta__sep { color: color-mix(in srgb, var(--muted-foreground) 45%, transparent); }
.ghcn-reading-meta__tag { color: var(--foreground); font-weight: 600; text-decoration: none; }
.ghcn-reading-meta__tag:hover { text-decoration: underline; text-underline-offset: 3px; }
${focusWithin('.ghcn-reading-meta')}
`,
  slots: { class: ['ghcn-reading-meta'], authorClass: ['ghcn-reading-meta__author'], tagClass: ['ghcn-reading-meta__tag'] },
  parameters: {
    variant: { description: 'Metadata display style.', options: ['default', 'compact', 'pill'], default: 'default' }
  }
});

module.exports = [hero, postList, authorStack, codeCopy, imageLightbox, backToTop, readingMeta];

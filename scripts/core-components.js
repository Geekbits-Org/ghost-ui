const { token, section, wideSection, sectionTitle, displayTitle, surface, cardTitle, focusWithin } = require('./component-defaults');

const siteHeader = {
  name: 'site-header',
  type: 'components:layout',
  description: 'Responsive Ghost navigation with search, member actions, and an accessible mobile menu.',
  dependencies: [],
  ghost_version: '>=5.0.0',
  files: [
    {
      name: 'site-header.hbs',
      type: 'partial',
      target: 'partials/components/site-header.hbs',
      content: `{{!-- Component: Site Header | Usage: {{> "components/site-header"}} --}}
<header class="ghcn-header">
    <div class="ghcn-header__inner ghcn-container">
        <a class="ghcn-header__brand" href="{{@site.url}}" aria-label="{{@site.title}} home">
            {{#if @site.logo}}
                <img src="{{@site.logo}}" alt="{{@site.title}}" />
            {{else}}
                <span>{{@site.title}}</span>
            {{/if}}
        </a>

        <nav class="ghcn-header__nav" aria-label="{{t "Primary navigation"}}">{{navigation}}</nav>

        <div class="ghcn-header__actions">
            {{#> @partial-block mobile=false}}{{search}}{{/@partial-block}}
            {{#if @site.members_enabled}}
            {{#if @member}}
                <a class="ghcn-button ghcn-button--outline" href="#/portal/account" data-portal="account">{{t "Account"}}</a>
            {{else}}
                <a class="ghcn-header__signin" href="#/portal/signin" data-portal="signin">{{t "Sign in"}}</a>
                {{#unless @site.members_invite_only}}
                {{#if @site.allow_self_signup}}
                <a class="ghcn-button" href="#/portal/signup" data-portal="signup">{{t "Subscribe"}}</a>
                {{/if}}
                {{/unless}}
            {{/if}}
            {{/if}}
        </div>

        <details class="ghcn-header__mobile">
            <summary class="ghcn-icon-button ghcn-button--outline" aria-label="{{t "Menu"}}">
                <svg aria-hidden="true" viewBox="0 0 24 24" width="20" height="20"><path d="M4 7h16M4 12h16M4 17h16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>
            </summary>
            <div class="ghcn-header__panel">
                <nav class="ghcn-header__mobile-nav" aria-label="{{t "Mobile navigation"}}">{{navigation}}</nav>
                <div class="ghcn-header__mobile-actions">
                    {{#> @partial-block mobile=true}}{{search}}{{/@partial-block}}
                    {{#if @site.members_enabled}}
                    {{#if @member}}
                        <a class="ghcn-button ghcn-button--outline" href="#/portal/account" data-portal="account">{{t "Account"}}</a>
                    {{else}}
                        <a class="ghcn-button ghcn-button--outline" href="#/portal/signin" data-portal="signin">{{t "Sign in"}}</a>
                        {{#unless @site.members_invite_only}}
                        {{#if @site.allow_self_signup}}
                        <a class="ghcn-button" href="#/portal/signup" data-portal="signup">{{t "Subscribe"}}</a>
                        {{/if}}
                        {{/unless}}
                    {{/if}}
                    {{/if}}
                </div>
            </div>
        </details>
    </div>
</header>`
    },
    {
      name: 'site-header.css',
      type: 'style',
      target: 'assets/css/components/site-header.css',
      content: `/* ghostcn: Site Header */
.ghcn-header { box-sizing: border-box; position: relative; z-index: 30; border-bottom: 1px solid var(--border); color: var(--foreground); background: color-mix(in srgb, var(--background) 92%, transparent); font-family: inherit; font-size: 16px; line-height: 1.5; isolation: isolate; }
.ghcn-header *, .ghcn-header *::before, .ghcn-header *::after { box-sizing: border-box; }
.ghcn-header__inner { display: flex; min-height: 64px; align-items: center; gap: ${token('grid-gap')}; }
.ghcn-header__brand { display: inline-flex; flex: 0 0 auto; align-items: center; color: var(--foreground); font-size: 1.125rem; font-weight: 800; letter-spacing: -0.025em; text-decoration: none; }
.ghcn-header__brand img { display: block; width: auto; max-width: 11rem; max-height: 2.25rem; }
.ghcn-header__nav { min-width: 0; flex: 1; }
.ghcn-header .nav { display: flex; flex-wrap: wrap; align-items: center; gap: 1.25rem; margin: 0; padding: 0; list-style: none; }
.ghcn-header .nav a, .ghcn-header__signin { color: var(--muted-foreground); font-size: 0.875rem; font-weight: 600; text-decoration: none; }
.ghcn-header .nav a:hover, .ghcn-header .nav-current a, .ghcn-header__signin:hover { color: var(--ghcn-link, var(--foreground)); }
.ghcn-header__actions { display: flex; align-items: center; gap: 0.75rem; }
.ghcn-header .gh-search-icon:focus-visible { border-radius: var(--radius); box-shadow: 0 0 0 2px var(--ring); }
.ghcn-header__mobile { display: none; margin-left: auto; }
.ghcn-header__mobile summary { list-style: none; }
.ghcn-header__mobile summary::-webkit-details-marker { display: none; }
.ghcn-header__panel { ${surface} position: absolute; top: calc(100% + 8px); right: 16px; left: 16px; padding: 16px; background: var(--popover); color: var(--popover-foreground); box-shadow: 0 8px 24px #0002; }
.ghcn-header__panel .nav { align-items: stretch; flex-direction: column; gap: 0.25rem; }
.ghcn-header__panel .nav a { display: block; border-radius: var(--radius); padding: 0.625rem 0.75rem; }
.ghcn-header__panel .nav a:hover { background: var(--muted); }
.ghcn-header__mobile-actions { display: flex; flex-wrap: wrap; align-items: center; gap: 0.5rem; margin-top: 1rem; padding-top: 1rem; border-top: 1px solid var(--border); }
.ghcn-header__mobile-actions .ghcn-button { flex: 1 1 auto; }
@media (max-width: 800px) { .ghcn-header__nav, .ghcn-header__actions { display: none; } .ghcn-header__mobile { display: block; } }
`
    }
  ],
  gscan: { rules_satisfied: ['GS010-PJ-VALID'], notes: 'Uses Ghost navigation, search, member state, and Portal triggers.' }
};

const siteFooter = {
  name: 'site-footer',
  type: 'components:layout',
  description: 'Publication footer with secondary navigation, social links, and Ghost attribution.',
  dependencies: [],
  ghost_version: '>=5.0.0',
  files: [
    {
      name: 'site-footer.hbs', type: 'partial', target: 'partials/components/site-footer.hbs',
      content: `{{!-- Component: Site Footer | Usage: {{> "components/site-footer"}} --}}
<footer class="ghcn-footer">
    <div class="ghcn-footer__inner ghcn-container">
        <div class="ghcn-footer__brand">
            <a href="{{@site.url}}">{{@site.title}}</a>
            {{#if @site.description}}<p>{{@site.description}}</p>{{/if}}
        </div>
        <nav class="ghcn-footer__nav" aria-label="{{t "Footer navigation"}}">{{navigation type="secondary"}}</nav>
        <div class="ghcn-footer__social">
            {{#if @site.facebook}}<a href="{{social_url type="facebook"}}" target="_blank" rel="noopener">Facebook</a>{{/if}}
            {{#if @site.twitter}}<a href="{{social_url type="twitter"}}" target="_blank" rel="noopener">X</a>{{/if}}
            <a href="{{#match @site.url "/"}}/rss/{{else}}{{@site.url}}/rss/{{/match}}">RSS</a>
        </div>
    </div>
    <div class="ghcn-footer__legal ghcn-container">
        {{#if cookiePreferences}}<button type="button" data-ghcn-cookie-open>{{t "Cookie preferences"}}</button>{{/if}}
        <span>{{#if copyright}}{{copyright}}{{else if @custom.footer_copyright}}{{@custom.footer_copyright}}{{else}}&copy; {{date format="YYYY"}} {{@site.title}}{{/if}}</span>
        <span>Published with <a href="https://ghost.org" target="_blank" rel="noopener">Ghost</a></span>
    </div>
</footer>`
    },
    {
      name: 'site-footer.css', type: 'style', target: 'assets/css/components/site-footer.css',
      content: `/* ghostcn: Site Footer */
.ghcn-footer { box-sizing: border-box; border-top: 1px solid var(--border); color: var(--foreground); background: var(--card); font-family: inherit; font-size: 16px; line-height: 1.5; isolation: isolate; }
.ghcn-footer *, .ghcn-footer *::before, .ghcn-footer *::after { box-sizing: border-box; }
.ghcn-footer__inner { display: grid; grid-template-columns: minmax(0,1.4fr) minmax(0,1fr) auto; gap: ${token('section-gap')}; padding-block: ${token('section-space')}; }
.ghcn-footer__brand a { color: var(--foreground); font-size: 1.125rem; font-weight: 800; text-decoration: none; }
.ghcn-footer__brand p { max-width: 30rem; margin: 0.5rem 0 0; color: var(--muted-foreground); font-size: 0.875rem; }
.ghcn-footer .nav { display: grid; grid-template-columns: repeat(2,minmax(0,1fr)); gap: 0.5rem 1.5rem; margin: 0; padding: 0; list-style: none; }
.ghcn-footer a { color: var(--muted-foreground); font-size: 0.875rem; text-decoration: none; }
.ghcn-footer a:hover { color: var(--foreground); }
.ghcn-footer__social { display: flex; flex-direction: column; gap: 0.5rem; }
.ghcn-footer__legal { display: flex; justify-content: space-between; gap: 1rem; border-top: 1px solid var(--border); padding-block: 1.25rem; color: var(--muted-foreground); font-size: 0.75rem; }
@media (max-width: 720px) { .ghcn-footer__inner { grid-template-columns: 1fr; gap: 2rem; } .ghcn-footer__social { flex-direction: row; flex-wrap: wrap; } }
@media (max-width: 480px) { .ghcn-footer__legal { align-items: flex-start; flex-direction: column; } }
`
    }
  ],
  gscan: { rules_satisfied: ['GS010-PJ-VALID'], notes: 'Uses Ghost secondary navigation and site globals.' }
};

const featuredPosts = {
  name: 'featured-posts',
  type: 'components:content',
  description: 'Responsive homepage hero populated from Ghost featured posts.',
  dependencies: [], ghost_version: '>=5.0.0',
  files: [
    {
      name: 'featured-posts.hbs', type: 'partial', target: 'partials/components/featured-posts.hbs',
      content: `{{!-- Component: Featured Posts | Usage: {{> "components/featured-posts"}} --}}
{{#get "posts" filter="featured:true" limit="3" include="authors,tags"}}
{{#if posts}}
<section class="ghcn-featured ghcn-container" aria-label="{{t "Featured posts"}}">
    <div class="ghcn-featured__heading">
        <div><span class="ghcn-badge">Featured</span><h2 class="ghcn-featured__title">{{t "Editor’s picks"}}</h2></div>
        {{#if ghostcnStyles.archiveHref}}<a href="{{ghostcnStyles.archiveHref}}">View all posts <span aria-hidden="true">&rarr;</span></a>{{/if}}
    </div>
    <div class="ghcn-featured__grid">
        {{#foreach posts}}
        <article class="ghcn-featured__card{{#has index="0"}} ghcn-featured__card--lead{{/has}}">
            {{#if feature_image}}
                <a class="ghcn-featured__image" href="{{url}}" tabindex="-1" aria-hidden="true">
                    <img src="{{img_url feature_image size="l"}}" alt="" loading="{{#has index="0"}}eager{{else}}lazy{{/has}}" />
                </a>
            {{/if}}
            <div class="ghcn-featured__content">
                <div class="ghcn-featured__meta">{{#if primary_tag}}<a href="{{primary_tag.url}}">{{primary_tag.name}}</a><span aria-hidden="true">&bull;</span>{{/if}}<span>{{reading_time}}</span></div>
                <h3><a href="{{url}}">{{title}}</a></h3>
                {{#has index="0"}}{{#if excerpt}}<p>{{excerpt words="30"}}</p>{{/if}}{{/has}}
            </div>
        </article>
        {{/foreach}}
    </div>
</section>
{{/if}}
{{/get}}`
    },
    {
      name: 'featured-posts.css', type: 'style', target: 'assets/css/components/featured-posts.css',
      content: `/* ghostcn: Featured Posts */
.ghcn-featured { ${section} }
.ghcn-featured *, .ghcn-featured *::before, .ghcn-featured *::after { box-sizing: border-box; }
.ghcn-featured__heading { display: flex; flex-wrap: wrap; align-items: end; justify-content: space-between; gap: 12px; margin-bottom: ${token('section-gap')}; }
.ghcn-featured__title { ${sectionTitle} margin: 8px 0 0; }
.ghcn-featured__heading > a { color: var(--muted-foreground); font-size: ${token('text-small')}; font-weight: 600; text-decoration: none; }
.ghcn-featured__grid { display: grid; grid-template-columns: minmax(0,2fr) minmax(0,1fr); gap: ${token('grid-gap')}; }
.ghcn-featured__card { ${surface} display: flex; flex-direction: column; overflow: hidden; transition: border-color 180ms ease; }
.ghcn-featured__card:hover { border-color: color-mix(in srgb, var(--foreground) 22%, var(--border)); }
.ghcn-featured__card--lead { grid-row: span 2; }
.ghcn-featured__card:only-child { grid-column: 1 / -1; grid-row: auto; }
.ghcn-featured__image { display: block; aspect-ratio: 16 / 9; overflow: hidden; background: var(--muted); }
.ghcn-featured__image img { display: block; width: 100%; height: 100%; object-fit: cover; transition: transform 300ms ease; }
.ghcn-featured__card:hover .ghcn-featured__image img { transform: scale(1.02); }
@media (prefers-reduced-motion: reduce) { .ghcn-featured__card, .ghcn-featured__image img { transition: none; transform: none; } }
.ghcn-featured__card--lead:not(:only-child) .ghcn-featured__image { flex: 1 1 auto; }
.ghcn-featured__content { padding: ${token('panel-padding')}; }
.ghcn-featured__meta { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 8px; color: var(--muted-foreground); font-size: ${token('text-meta')}; }
.ghcn-featured__meta a, .ghcn-featured__content h3 a { color: inherit; text-decoration: none; }
.ghcn-featured a:hover { text-decoration: underline; text-underline-offset: 3px; }
.ghcn-featured__content h3 { ${cardTitle} margin: 0; }
.ghcn-featured__card--lead h3 { ${sectionTitle} }
.ghcn-featured__content p { max-width: 60ch; margin: 8px 0 0; color: var(--muted-foreground); font-size: ${token('text-small')}; }
${focusWithin('.ghcn-featured')}
.ghcn-featured__image:focus-visible { outline-offset: -3px; }
@media (max-width: 720px) { .ghcn-featured__grid { grid-template-columns: 1fr; } .ghcn-featured__card--lead { grid-row: auto; } }
`
    }
  ],
  gscan: { rules_satisfied: ['GS010-PJ-VALID'], notes: 'Uses the Ghost get helper and featured post filter.' }
};

const pagination = {
  name: 'pagination',
  type: 'components:navigation',
  description: 'Accessible, responsive replacement for Ghost’s native pagination markup.',
  dependencies: [], ghost_version: '>=5.0.0',
  files: [
    {
      name: 'pagination.hbs', type: 'partial', target: 'partials/pagination.hbs', placement: 'theme',
      content: `{{#if prev}}
<nav class="ghcn-pagination" aria-label="{{t "Pagination"}}">
    <div class="ghcn-pagination__side"><a class="ghcn-button ghcn-button--outline" href="{{page_url prev}}" rel="prev" aria-label="{{t "Newer stories"}}"><span aria-hidden="true">&larr;</span> Newer</a></div>
    <span class="ghcn-pagination__status">Page <strong>{{page}}</strong> of <strong>{{pages}}</strong></span>
    <div class="ghcn-pagination__side ghcn-pagination__side--end">{{#if next}}<a class="ghcn-button ghcn-button--outline" href="{{page_url next}}" rel="next" aria-label="{{t "Older stories"}}">Older <span aria-hidden="true">&rarr;</span></a>{{/if}}</div>
</nav>
{{else}}{{#if next}}
<nav class="ghcn-pagination" aria-label="{{t "Pagination"}}">
    <div class="ghcn-pagination__side"></div>
    <span class="ghcn-pagination__status">Page <strong>{{page}}</strong> of <strong>{{pages}}</strong></span>
    <div class="ghcn-pagination__side ghcn-pagination__side--end"><a class="ghcn-button ghcn-button--outline" href="{{page_url next}}" rel="next" aria-label="{{t "Older stories"}}">Older <span aria-hidden="true">&rarr;</span></a></div>
</nav>
{{/if}}{{/if}}`
    },
    {
      name: 'pagination.css', type: 'style', target: 'assets/css/components/pagination.css',
      content: `/* ghostcn: Pagination */
.ghcn-pagination { ${section} ${wideSection} display: grid; grid-template-columns: 1fr auto 1fr; align-items: center; gap: ${token('grid-gap')}; }
.ghcn-pagination *, .ghcn-pagination *::before, .ghcn-pagination *::after { box-sizing: border-box; }
.ghcn-pagination__side { display: flex; }
.ghcn-pagination__side--end { justify-content: flex-end; }
.ghcn-pagination__status { font-variant-numeric: tabular-nums; color: var(--muted-foreground); font-size: 0.8125rem; }
@media (max-width: 480px) { .ghcn-pagination { grid-template-columns: 1fr 1fr; } .ghcn-pagination__status { grid-column: 1 / -1; grid-row: 1; text-align: center; } }
`
    }
  ],
  gscan: { rules_satisfied: ['GS010-PJ-VALID'], notes: 'Installs as partials/pagination.hbs so the native pagination helper uses it.' }
};

const postHeader = {
  name: 'post-header',
  type: 'components:content',
  description: 'Editorial post heading with tags, author metadata, reading time, and responsive feature image.',
  dependencies: [], ghost_version: '>=5.0.0',
  files: [
    {
      name: 'post-header.hbs', type: 'partial', target: 'partials/components/post-header.hbs',
      content: `{{!-- Component: Post Header | Usage: inside {{#post}} --}}
<header class="ghcn-post-header ghcn-container">
    {{#if primary_tag}}<a class="ghcn-badge" href="{{primary_tag.url}}">{{primary_tag.name}}</a>{{/if}}
    <h1 class="ghcn-post-header__title">{{title}}</h1>
    {{#if custom_excerpt}}<p class="ghcn-post-header__excerpt">{{custom_excerpt}}</p>{{/if}}
    {{#unless hideMeta}}{{#> @partial-block}}<div class="ghcn-post-header__meta">
        {{#primary_author}}
            <a class="ghcn-post-header__author" href="{{url}}">
                {{#if profile_image}}<img class="ghcn-avatar" src="{{img_url profile_image size="xs"}}" alt="" />{{/if}}
                <span>{{name}}</span>
            </a>
            <span aria-hidden="true">&bull;</span>
        {{/primary_author}}
        <time datetime="{{date format="YYYY-MM-DD"}}">{{date format="D MMM YYYY"}}</time>
        <span aria-hidden="true">&bull;</span>
        <span>{{reading_time}}</span>
    </div>{{/@partial-block}}{{/unless}}
    {{#if feature_image}}
        <figure class="ghcn-post-header__media"{{#if naturalImage}} data-natural{{/if}}>
            <img fetchpriority="high" class="ghcn-post-header__image" srcset="{{img_url feature_image size="s"}} 400w, {{img_url feature_image size="m"}} 750w, {{img_url feature_image size="l"}} 1200w, {{img_url feature_image size="xl"}} 2000w" sizes="{{#if imageSizes}}{{imageSizes}}{{else}}(min-width: 1100px) 1040px, 94vw{{/if}}" src="{{img_url feature_image size="xl"}}" alt="{{#if feature_image_alt}}{{feature_image_alt}}{{else}}{{title}}{{/if}}" />
            {{#if feature_image_caption}}<figcaption>{{feature_image_caption}}{{#if credit}} · {{credit}}{{/if}}</figcaption>{{else if credit}}<figcaption>{{credit}}</figcaption>{{/if}}
        </figure>
    {{/if}}
</header>`
    },
    {
      name: 'post-header.css', type: 'style', target: 'assets/css/components/post-header.css',
      content: `/* ghostcn: Post Header */
.ghcn-post-header { ${section} width: min(100% - 32px, var(--ghcn-container-width, 1040px)); margin-inline: auto; text-align: center; }
.ghcn-post-header *, .ghcn-post-header *::before, .ghcn-post-header *::after { box-sizing: border-box; }
.ghcn-post-header__title { ${displayTitle} max-width: 22ch; margin: 14px auto 14px; }
.ghcn-post-header__excerpt { max-width: 58ch; margin: 0 auto 20px; color: var(--muted-foreground); font-family: var(--ghcn-font-prose, var(--gh-font-body, inherit)); font-size: ${token('text-deck')}; line-height: ${token('leading-body')}; }
.ghcn-post-header__meta, .ghcn-post-header__author { display: flex; align-items: center; justify-content: center; gap: 10px; }
.ghcn-post-header__meta { flex-wrap: wrap; color: var(--muted-foreground); font-size: 13.5px; }
.ghcn-post-header__author { color: var(--foreground); font-weight: 600; text-decoration: none; }
.ghcn-post-header__author .ghcn-avatar { width: 32px; height: 32px; border-radius: 9999px; object-fit: cover; }
.ghcn-post-header__media { margin: 32px auto 0; max-width: 1040px; }
.ghcn-post-header__image { display: block; width: 100%; aspect-ratio: 16 / 9; max-height: 580px; border-radius: calc(${token('panel-radius')} + 6px); border: 1px solid color-mix(in srgb, var(--border) 70%, transparent); object-fit: cover; }
.ghcn-post-header__media[data-natural] .ghcn-post-header__image { height: auto; max-height: none; aspect-ratio: auto; object-fit: contain; }
.ghcn-post-header__media figcaption { margin-top: 12px; color: var(--muted-foreground); font-size: 13px; }
`
    }
  ],
  gscan: { rules_satisfied: ['GS010-PJ-VALID'], notes: 'Uses native post, author, image, tag, date, and reading-time data.' }
};

const memberCta = {
  name: 'member-cta',
  type: 'components:members',
  description: 'Context-aware member CTA for visitors, free members, paid members, and protected posts.',
  dependencies: [], ghost_version: '>=5.0.0',
  files: [
    {
      name: 'member-cta.hbs', type: 'partial', target: 'partials/components/member-cta.hbs',
      content: `{{!-- Component: Member CTA | Usage: inside {{#post}} after {{content}} --}}
{{#if @site.members_enabled}}
<aside class="ghcn-member-cta">
    {{#if access}}
        {{#if @member}}
            <span class="ghcn-badge">Member access</span>
            <h2 class="ghcn-member-cta__title">You’re all caught up</h2>
            {{#if readingHref}}<a class="ghcn-button" href="{{readingHref}}">Continue reading</a>{{/if}}
            <p class="ghcn-member-cta__description">Manage your subscription, email preferences, and account details in Portal.</p>
            <a class="ghcn-button ghcn-button--outline" href="#/portal/account" data-portal="account">Manage account</a>
        {{else}}
            {{#if @site.allow_self_signup}}
            <span class="ghcn-badge">Join the publication</span>
            <h2 class="ghcn-member-cta__title">Enjoying this story?</h2>
            <p class="ghcn-member-cta__description">Subscribe for new posts and member updates delivered directly to your inbox.</p>
            <div class="ghcn-member-cta__actions"><a class="ghcn-button" href="#/portal/signup" data-portal="signup">{{t "Subscribe"}}</a><a class="ghcn-button ghcn-button--ghost" href="#/portal/signin" data-portal="signin">{{t "Sign in"}}</a></div>
            {{else}}
            <h2 class="ghcn-member-cta__title">Already a member?</h2>
            <a class="ghcn-button ghcn-button--outline" href="#/portal/signin" data-portal="signin">{{t "Sign in"}}</a>
            {{/if}}
        {{/if}}
    {{else}}
        {{#if @member.paid}}
            <span class="ghcn-badge">Account required</span>
            <h2 class="ghcn-member-cta__title">This post isn’t included in your plan</h2>
            <p class="ghcn-member-cta__description">Open your account to review your membership and available plans.</p>
            <a class="ghcn-button" href="#/portal/account" data-portal="account">Manage account</a>
        {{else if @member}}
            {{#if @site.paid_members_enabled}}
            {{#if @site.allow_self_signup}}
            <span class="ghcn-badge">Paid members</span>
            <h2 class="ghcn-member-cta__title">Upgrade to continue reading</h2>
            <p class="ghcn-member-cta__description">Review the available plans to find one that includes this post.</p>
            <a class="ghcn-button" href="#/portal/account/plans" data-portal="account/plans">Upgrade membership</a>
            {{else}}
            <h2 class="ghcn-member-cta__title">This post requires a different membership</h2>
            <a class="ghcn-button ghcn-button--outline" href="#/portal/account" data-portal="account">Manage account</a>
            {{/if}}
            {{else}}
            <h2 class="ghcn-member-cta__title">This post is not available with your membership</h2>
            <a class="ghcn-button ghcn-button--outline" href="#/portal/account" data-portal="account">Manage account</a>
            {{/if}}
        {{else}}
            <span class="ghcn-badge">Members only</span>
            <h2 class="ghcn-member-cta__title">Continue reading with a membership</h2>
            <p class="ghcn-member-cta__description">This post requires a membership with access. Already a member? Sign in to continue.</p>
            <div class="ghcn-member-cta__actions">{{#if @site.allow_self_signup}}<a class="ghcn-button" href="#/portal/signup" data-portal="signup">View memberships</a>{{/if}}<a class="ghcn-button ghcn-button--outline" href="#/portal/signin" data-portal="signin">{{t "Sign in"}}</a></div>
        {{/if}}
    {{/if}}
</aside>
{{/if}}`
    },
    {
      name: 'member-cta.css', type: 'style', target: 'assets/css/components/member-cta.css',
      content: `/* ghostcn: Member CTA */
.ghcn-member-cta { ${surface} margin-block: ${token('section-space')}; font-family: inherit; font-size: ${token('text-body')}; line-height: 1.5; width: min(100% - 32px, 704px); margin-inline: auto; padding: ${token('panel-padding')}; text-align: center; }
.ghcn-member-cta *, .ghcn-member-cta *::before, .ghcn-member-cta *::after { box-sizing: border-box; }
.ghcn-member-cta__title { ${sectionTitle} margin: 12px 0 8px; color: inherit; }
.ghcn-member-cta__description { max-width: 60ch; margin: 0 auto 16px; color: var(--muted-foreground); font-size: ${token('text-small')}; }
.ghcn-member-cta__actions { display: flex; flex-wrap: wrap; justify-content: center; gap: 0.75rem; }
`
    }
  ],
  gscan: { rules_satisfied: ['GS010-PJ-VALID'], notes: 'Uses post access, member state, paid status, and native Portal triggers.' }
};

module.exports = [siteHeader, siteFooter, featuredPosts, pagination, postHeader, memberCta];

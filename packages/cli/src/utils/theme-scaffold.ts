import fs from 'fs';
import path from 'path';
import cliPackage from '../../package.json';
import { resolveWithinTheme } from './theme-files';
import { tailwindTheme } from './styles';
import { themeToolPath } from './theme-tooling';

export type PackageManager = 'npm' | 'pnpm' | 'yarn' | 'bun';
export type ColorScheme = 'Light' | 'Dark' | 'Auto';

export interface ScaffoldThemeOptions {
  parentDirectory: string;
  themeName: string;
  style: 'tailwind' | 'css';
  colorScheme: ColorScheme;
  packageManager: PackageManager;
  authorName?: string;
  authorEmail?: string;
  includeNewsletter?: boolean;
  includeAuthorCard?: boolean;
  includePricing?: boolean;
  includeDirectories?: boolean;
}

export interface ScaffoldThemeResult {
  themeRoot: string;
  files: string[];
}

export const REQUIRED_STARTER_COMPONENTS = [
  'skip-link',
  'site-header',
  'site-footer',
  'featured-posts',
  'pagination',
  'post-header',
  'member-cta',
  'post-card'
] as const;

export function sanitizeThemeName(value: string): string {
  const name = value.trim().toLowerCase();
  if (!/^[a-z0-9][a-z0-9-]*$/.test(name) || name.endsWith('-') || name.includes('--')) {
    throw new Error('Theme names must use lowercase letters, numbers, and single hyphens (for example: my-theme).');
  }
  return name;
}

function baseThemeCss(): string {
  return `/* Theme-level styles. ghostcn components keep their own portable stylesheets. */
*, *::before, *::after { box-sizing: border-box; }
html { font-size: 100%; }
body {
  min-height: 100vh;
  margin: 0;
  color: var(--foreground, #09090b);
  background: var(--background, #fff);
  font-family: var(--ghcn-font-ui, var(--gh-font-body, system-ui, sans-serif));
  font-size: 1rem;
  line-height: 1.6;
  -webkit-font-smoothing: antialiased;
}
img { max-width: 100%; }
/* Ghost comments paints its own text colors inside a transparent iframe.
   Match the embedded document's native scheme so dark mode does not force a white canvas. */
iframe[title="comments-frame"] { color-scheme: normal; }
h1, h2, h3, h4, h5, h6 { font-family: var(--ghcn-font-heading, var(--gh-font-heading, inherit)); }
.ghcn-main { min-height: 65vh; overflow-x: clip; }
.ghcn-page-heading { width: min(100% - 32px, var(--ghcn-container-width, 1152px)); margin: var(--ghcn-section-space) auto var(--ghcn-section-gap); }
.ghcn-page-heading h1 { margin: 0; font-size: var(--ghcn-title-display); line-height: 1.08; letter-spacing: -.045em; overflow-wrap: anywhere; text-wrap: balance; }
.ghcn-page-heading p { max-width: 42rem; margin: 1rem 0 0; color: var(--muted-foreground); font-size: 1.125rem; }
.ghcn-starter-posts { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 280px), 1fr)); gap: var(--ghcn-grid-gap); width: min(100% - 32px, var(--ghcn-container-width, 1152px)); margin: var(--ghcn-section-space) auto; }
.ghcn-article { width: min(100% - 2rem, var(--ghcn-article-width, 46rem)); margin: 0 auto 4rem; }
html[data-ghcn-font="sans"] body { --gh-font-heading: var(--ghcn-font-sans); --gh-font-body: var(--ghcn-font-sans); }
html[data-ghcn-font="serif"] body { --gh-font-heading: var(--ghcn-font-serif); --gh-font-body: var(--ghcn-font-serif); }
html[data-ghcn-font="mono"] body { --gh-font-heading: var(--ghcn-font-mono); --gh-font-body: var(--ghcn-font-mono); }
html[data-ghcn-width="focused"] { --ghcn-article-width: 40rem; --ghcn-container-width: 960px; }
html[data-ghcn-width="wide"] { --ghcn-article-width: 54rem; --ghcn-container-width: 1280px; }
.ghcn-article-content { color: var(--foreground); font-family: var(--ghcn-font-prose, var(--gh-font-body, inherit)); font-size: var(--ghcn-text-prose, 18px); line-height: var(--ghcn-leading-prose, 1.7); }
.ghcn-article-content > * { margin-block: 0 var(--ghcn-paragraph-gap, 1.25em); }
.ghcn-article-content > :is(h1,h2,h3,h4,h5,h6) { margin-block: var(--ghcn-heading-gap, 1.25em) .5em; line-height: var(--ghcn-leading-section, 1.18); letter-spacing: var(--ghcn-tracking-section, -.025em); }
.ghcn-article-content > :is(h1,h2) { font-size: min(1.75em, var(--ghcn-prose-heading-max, 36px)); }
.ghcn-article-content > h3 { font-size: min(1.4em, var(--ghcn-prose-subheading-max, 28px)); }
.ghcn-article-content > h4 { font-size: 1.15em; }
.ghcn-article-content > h5 { font-size: 1.05em; }
.ghcn-article-content > h6 { font-size: 1em; font-style: italic; }
.ghcn-article-content > :first-child { margin-top: 0; }
.ghcn-article-content :is(pre,code) { font-family: var(--ghcn-font-mono, monospace); }
.ghcn-article-content pre { max-width: 100%; overflow: auto; }
.ghcn-article-content pre code { font-size: inherit; }
.ghcn-article-content a { color: var(--ghcn-link, var(--primary)); }
.ghcn-article-content img, .ghcn-article-content .kg-card { max-width: 100%; }
.ghcn-article-content .kg-width-wide { width: min(72rem, 100vw - 2rem); max-width: none; margin-left: 50%; transform: translateX(-50%); }
.ghcn-article-content .kg-width-full { width: 100vw; max-width: none; margin-left: 50%; transform: translateX(-50%); }
.ghcn-empty { width: min(100% - 2rem, 42rem); margin: 4rem auto; padding: 3rem; border: 1px dashed var(--border); border-radius: min(var(--radius), 1rem); color: var(--muted-foreground); text-align: center; }
.ghcn-error { width: min(100% - 2rem, 38rem); margin: 5rem auto; text-align: center; }
.ghcn-error__code { margin: 0; color: var(--muted-foreground); font-size: 0.875rem; font-weight: 600; letter-spacing: 0.08em; text-transform: uppercase; }
.ghcn-error__title { margin: 0.75rem 0 0; font-size: var(--ghcn-title-display); line-height: 1.1; letter-spacing: -0.04em; }
.ghcn-error__message { margin: 1rem auto 1.75rem; color: var(--muted-foreground); max-width: 30rem; }
`;
}

function defaultTemplate(): string {
  return `<!DOCTYPE html>
<html lang="{{@site.locale}}" data-ghcn-secondary="{{@custom.secondary_accent}}"{{#match @custom.color_scheme "Dark"}} class="dark-mode"{{else match @custom.color_scheme "Auto"}} class="auto-color"{{/match}}{{#match @custom.typography "Modern sans"}} data-ghcn-font="sans"{{else match @custom.typography "Editorial serif"}} data-ghcn-font="serif"{{else match @custom.typography "Classic mono"}} data-ghcn-font="mono"{{/match}}{{#match @custom.content_width "Focused"}} data-ghcn-width="focused"{{else match @custom.content_width "Wide"}} data-ghcn-width="wide"{{/match}}>
<head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>{{meta_title}}</title>
    {{!-- ghostcn:theme-styles --}}
    <link rel="stylesheet" href="{{asset "built/screen.css"}}" />
    {{ghost_head}}
</head>
<body class="{{body_class}}">
    {{> "components/skip-link"}}
    {{> "components/site-header"}}
    <main class="ghcn-main" id="main-content" tabindex="-1">{{{body}}}</main>
    {{> "components/site-footer"}}
    {{ghost_foot}}
</body>
</html>
`;
}

function indexTemplate(options: ScaffoldThemeOptions): string {
  const extras = [
    options.includeNewsletter ? '{{> "components/newsletter-form" title="Never miss a story"}}' : '',
    options.includePricing ? '{{> "components/pricing-table" title="Support this publication"}}' : ''
  ].filter(Boolean).join('\n\n');
  return `{{!< default}}

{{#is "home"}}{{#if @custom.show_publication_cover}}{{> "components/featured-posts"}}{{/if}}{{/is}}

<header class="ghcn-page-heading">
    <h1>{{@site.title}}</h1>
    {{#if @site.description}}<p>{{@site.description}}</p>{{/if}}
</header>

{{#if posts}}
<section class="ghcn-starter-posts" aria-label="{{t "Latest posts"}}">
    {{#foreach posts}}{{> "components/post-card"}}{{/foreach}}
</section>
{{else}}
<div class="ghcn-empty">{{t "Publish your first post in Ghost Admin to see it here."}}</div>
{{/if}}

{{pagination}}
${extras ? `\n${extras}\n` : ''}`;
}

function postTemplate(options: ScaffoldThemeOptions): string {
  const author = options.includeAuthorCard
    ? '\n    {{#if @custom.show_post_author}}{{#primary_author}}{{> "components/author-card"}}{{/primary_author}}{{/if}}\n'
    : '';
  return `{{!< default}}

{{#post}}
    {{> "components/post-header"}}
    <article class="ghcn-article {{post_class}}">
        <div class="ghcn-article-content">{{content}}</div>
    </article>
    {{#if access}}{{> "components/member-cta"}}{{/if}}
${author}    {{comments}}
{{/post}}
`;
}

export const DIRECTORY_COMPONENTS = [
  'tag-grid', 'author-list', 'account-card', 'subscribe-bar', 'pricing-table'
] as const;

function directoryTemplates(): Record<string, string> {
  const files: Record<string, string> = {};
  for (const slug of ['topics', 'authors', 'membership']) {
    const page = '{{!< default}}\n{{> "publication-page" directory="' + slug + '"}}\n';
    files['page-' + slug + '.hbs'] = page;
    files['custom-' + slug + '.hbs'] = page;
  }
  files['partials/publication-page.hbs'] = `{{#post}}
  <header class="ghcn-page-heading">
    <h1>{{title}}</h1>
    {{#unless html}}{{#if custom_excerpt}}<p>{{custom_excerpt}}</p>{{/if}}{{/unless}}
  </header>
  {{#if html}}<article class="ghcn-article ghcn-article-content">{{content}}</article>{{/if}}
  {{#if access}}
    {{#match ../directory "topics"}}
      {{#get "tags" filter="visibility:public" include="count.posts" limit="100" order="count.posts desc,slug asc" as |subjects|}}
        {{> "components/tag-grid" useProvided=true tags=subjects showCount=true heading=(t "Browse topics")}}
      {{else}}
        <p class="ghcn-page-heading">{{t "Topics will appear when stories are tagged."}}</p>
      {{/get}}
    {{else match ../directory "authors"}}
      {{#get "authors" include="count.posts" limit="100" order="name asc,slug asc" as |contributors|}}
        {{> "components/author-list" useProvided=true authors=contributors heading=(t "All contributors")}}
      {{else}}
        <p class="ghcn-page-heading">{{t "Contributors will appear here after publication."}}</p>
      {{/get}}
    {{else}}
      {{#if @site.members_enabled}}
        {{#if @member}}
          {{> "components/account-card"}}
        {{else}}
          {{#if @site.members_invite_only}}
            {{> "components/account-card" description=(t "New memberships are by invitation.")}}
          {{else if @site.allow_self_signup}}
            {{#if @site.paid_members_enabled}}
              {{> "components/pricing-table"}}
            {{else}}
              {{> "components/subscribe-bar" buttonText=(t "Join free")}}
            {{/if}}
            <p class="ghcn-page-heading"><a href="#/portal/signin" data-portal="signin">{{t "Sign in"}}</a></p>
          {{else}}
            {{> "components/account-card"}}
          {{/if}}
        {{/if}}
      {{else}}
        <p class="ghcn-page-heading">{{t "Membership is closed."}}</p>
      {{/if}}
    {{/match}}
  {{else}}
    {{> "components/member-cta"}}
  {{/if}}
{{/post}}
`;
  return files;
}

function pageTemplate(): string {
  return `{{!< default}}

{{#post}}
    {{#match @page.show_title_and_feature_image}}
        {{> "components/post-header" hideMeta=true}}
    {{/match}}
    <article class="ghcn-article {{post_class}}">
        <div class="ghcn-article-content">{{content}}</div>
    </article>
{{/post}}
`;
}

function archiveTemplate(kind: 'tag' | 'author'): string {
  const header = kind === 'tag'
    ? `{{#tag}}<header class="ghcn-page-heading"><h1>{{name}}</h1>{{#if description}}<p>{{description}}</p>{{/if}}</header>{{/tag}}`
    : `{{#author}}<header class="ghcn-page-heading"><h1>{{name}}</h1>{{#if bio}}<p>{{bio}}</p>{{/if}}</header>{{/author}}`;
  return `{{!< default}}

${header}
<section class="ghcn-starter-posts" aria-label="{{t "Posts"}}">
    {{#foreach posts}}{{> "components/post-card"}}{{/foreach}}
</section>
{{pagination}}
`;
}

function errorTemplate(): string {
  return `{{!< default}}

<section class="ghcn-error">
    <p class="ghcn-error__code">{{statusCode}}</p>
    <h1 class="ghcn-error__title">{{message}}</h1>
    <p class="ghcn-error__message">{{t "The page you are looking for may have moved or no longer exists."}}</p>
    <a class="ghcn-button" href="{{@site.url}}">{{t "Back to"}} {{@site.title}}</a>
</section>
`;
}

function packageJson(options: ScaffoldThemeOptions): string {
  const gscanCommand: Record<PackageManager, string> = {
    npm: 'npx --yes gscan@6.4.2 .',
    pnpm: 'pnpm dlx gscan@6.4.2 .',
    yarn: 'yarn dlx gscan@6.4.2 .',
    bun: 'bunx gscan@6.4.2 .'
  };
  const zipScript = `${options.packageManager} run build && node ./scripts/zip.mjs`;
  const scripts = options.style === 'tailwind'
    ? {
        dev: 'tailwindcss -i ./assets/css/source.css -o ./assets/built/screen.css --watch',
        build: 'tailwindcss -i ./assets/css/source.css -o ./assets/built/screen.css --minify',
        bundle: 'node ./scripts/theme-tools.mjs bundle',
        unbundle: 'node ./scripts/theme-tools.mjs unbundle',
        test: 'node ./scripts/check.mjs',
        zip: zipScript,
        validate: gscanCommand[options.packageManager]
      }
    : {
        dev: 'node ./scripts/dev.mjs',
        build: 'node ./scripts/build.mjs',
        bundle: 'node ./scripts/theme-tools.mjs bundle',
        unbundle: 'node ./scripts/theme-tools.mjs unbundle',
        test: 'node ./scripts/check.mjs',
        zip: zipScript,
        validate: gscanCommand[options.packageManager]
      };
  const devDependencies: Record<string, string> = {};
  if (options.style === 'tailwind') {
    devDependencies.tailwindcss = '^4.1.0';
    devDependencies['@tailwindcss/cli'] = '^4.1.0';
  }
  return JSON.stringify({
    name: options.themeName,
    description: `A Ghost theme created with ghostcn`,
    version: '1.0.0',
    private: true,
    author: {
      name: options.authorName || 'Theme Author',
      email: options.authorEmail || 'hello@example.com'
    },
    engines: { ghost: '>=5.54.1', node: options.style === 'tailwind' ? '>=20.0.0' : '>=18.0.0' },
    license: 'MIT',
    keywords: ['ghost-theme', 'ghost', 'ghostcn'],
    scripts,
    devDependencies,
    config: {
      posts_per_page: 9,
      card_assets: true,
      image_sizes: { xs: { width: 160 }, s: { width: 400 }, m: { width: 750 }, l: { width: 1200 }, xl: { width: 2000 } },
      custom: {
        color_scheme: { type: 'select', options: ['Light', 'Dark', 'Auto'], default: options.colorScheme, description: 'Choose the default publication appearance.' },
        typography: { type: 'select', options: ['Modern sans', 'Editorial serif', 'Classic mono', 'Ghost fonts'], default: 'Ghost fonts', description: 'Inherit Ghost Admin fonts or choose a separate typography preset.' },
        secondary_accent: { type: 'select', options: ['Follow primary', 'Vermilion', 'Forest', 'Indigo', 'Monochrome'], default: 'Follow primary', description: 'Optional highlight for links and labels. Buttons keep the primary accent.' },
        content_width: { type: 'select', options: ['Standard', 'Focused', 'Wide'], default: 'Standard', description: 'Adjust article reading measure and layout width.' },
        show_publication_cover: { type: 'boolean', default: true, group: 'homepage', description: 'Display the featured stories section on the homepage.' },
        show_post_author: { type: 'boolean', default: true, group: 'post', description: 'Show the author profile card beneath published articles.' },
        footer_copyright: { type: 'text', description: 'Optional custom copyright line shown in the site footer.' }
      }
    }
  }, null, 2) + '\n';
}

function readme(options: ScaffoldThemeOptions): string {
  const run = options.packageManager === 'npm' ? 'npm run' : `${options.packageManager} run`;
  return `# ${options.themeName}

A Ghost theme generated by [ghostcn](https://www.npmjs.com/package/ghostcn). See the [Ghostcn documentation](${cliPackage.homepage}) for setup and component usage.

${options.includeDirectories ? "## Publication pages\n\nPublish pages with the slugs topics, authors and membership, or choose their custom templates for other slugs. Add the published URLs to Ghost navigation. Only public topics and available membership options are shown. The first 100 topics and authors are listed.\n" : ""}
## Development

\`\`\`bash
${options.packageManager} install
${run} dev
\`\`\`

Use \`${run} build\` for a production stylesheet, \`${run} test\` for offline scaffold checks, and \`${run} validate\` for official gscan validation (downloads the pinned validator on demand).

The dev command only watches CSS. It does not start Ghost or serve this theme.
Use Node 22.13.1+ or Node 24 for official gscan validation. ${options.style === 'tailwind' ? 'The Tailwind build requires Node 20 or later.' : 'The vanilla build needs Node 18 or later.'}

## Preview in Ghost

1. Install and start a local Ghost development site using the [official guide](https://docs.ghost.org/install/local/).
2. Place this entire theme folder under that site's \`content/themes\` directory. Run the commands above from the moved folder.
3. From the Ghost installation directory, run \`ghost restart\` so Ghost discovers the new theme.
4. Open your site's \`/ghost/\` admin, go to Settings → Design → Change theme, and activate this theme.
5. Open the site's URL (usually http://localhost:2368). Keep \`${run} dev\` running and refresh the browser after edits. If Ghost is not running, use \`ghost start\` from its installation directory.

Do not edit or replace Ghost's own installation files. For remote Ghost or Ghost(Pro), upload a ZIP instead of using the local preview steps.

## Customize

You own the files in \`partials/components\` and \`assets/css/components\`. ${options.style === 'tailwind'
    ? 'Add normal Tailwind classes to the markup, for example `ghcn-button bg-purple-600 hover:bg-purple-700 text-white`. No important modifier is needed for ghostcn defaults. Semantic utilities such as `bg-primary` and `border-border` are configured in `assets/css/ghostcn-tailwind.css`. Put additional CSS in `assets/css/source.css`.'
    : 'Edit the component CSS directly, or put token and selector overrides in `assets/css/source.css`. The built stylesheet loads after ghostcn, so equal-specificity overrides win.'}

Prefer per-instance styling parameters over modifying the shared partial:

\`\`\`handlebars
{{> "components/pricing-table"
    class="${options.style === 'tailwind' ? 'mx-auto my-12 w-full max-w-md' : 'membership'}"
    cardClass="${options.style === 'tailwind' ? 'rounded-2xl bg-card p-8 shadow-lg' : 'membership-card'}"
    buttonClass="${options.style === 'tailwind' ? 'bg-purple-600 hover:bg-purple-700 text-white' : 'membership-button'}"
}}
\`\`\`

Every component accepts \`class\` for its root; named slots (such as \`buttonClass\`, \`titleClass\` and \`inputClass\`) apply to the corresponding internal elements when present. Available slots are listed in the installed partial's opening comment and in the ghostcn documentation. Pricing also accepts \`titleClass\` and \`gridClass\`. ${options.style === 'tailwind' ? 'Keep classes as complete literal strings in scanned .hbs files and keep the dev watcher running.' : 'Define your custom class selectors in assets/css/source.css, matching default specificity where needed.'} Re-adding a component can overwrite its partial/CSS but does not overwrite styling kept in calling templates or source.css. These parameters do not style Ghost-owned Portal, search or comments UI.

Membership UI follows Ghost's enabled/invite-only/paid settings. Pricing comes from public tiers configured in Ghost Admin; payments must be configured before paid plans appear. The custom \`partials/content-cta.hbs\` renders one paywall for protected posts without exposing restricted content.

## Package for upload

\`\`\`bash
${run} test
${run} validate
${run} zip
\`\`\`

The zip command builds first, then writes \`dist/${options.themeName}-1.0.0.zip\` (the filename follows package.json's version). It contains runtime templates and assets, not node_modules, scripts, lockfiles, or repository metadata. Re-running replaces that generated ZIP. Upload it in Ghost Admin → Settings → Design → Change theme → Upload theme. Offline checks do not replace gscan or testing on your target Ghost version (minimum 5.54.1).
`;
}

const vanillaBuildScript = `import { copyFileSync, mkdirSync } from 'node:fs';
mkdirSync(new URL('../assets/built/', import.meta.url), { recursive: true });
copyFileSync(new URL('../assets/css/source.css', import.meta.url), new URL('../assets/built/screen.css', import.meta.url));
console.log('Built assets/built/screen.css');
`;

const vanillaDevScript = `import { watch } from 'node:fs';
import './build.mjs';
const source = new URL('../assets/css/source.css', import.meta.url);
let timer;
console.log('Watching assets/css/source.css — press Ctrl+C to stop.');
watch(source, () => {
  clearTimeout(timer);
  timer = setTimeout(() => import('./build.mjs?' + Date.now()), 50);
});
`;


export function scaffoldTheme(options: ScaffoldThemeOptions): ScaffoldThemeResult {
  const themeName = sanitizeThemeName(options.themeName);
  const parent = path.resolve(options.parentDirectory);
  const themeRoot = path.resolve(parent, themeName);
  if (themeRoot === parent || !themeRoot.startsWith(`${parent}${path.sep}`)) {
    throw new Error('The generated theme must stay inside the selected parent directory.');
  }
  if (fs.existsSync(themeRoot) && fs.readdirSync(themeRoot).length > 0) {
    throw new Error(`Cannot create "${themeName}" because that directory is not empty.`);
  }
  fs.mkdirSync(themeRoot, { recursive: true });

  const css = baseThemeCss();
  const sourceCss = options.style === 'tailwind'
    ? `@import "tailwindcss";\n@source "../../**/*.hbs";\n@import "./ghostcn-tailwind.css";\n\n@layer base {\n${css}}\n`
    : css;
  const files: Record<string, string> = {
    'package.json': packageJson({ ...options, themeName }),
    'default.hbs': defaultTemplate(),
    'index.hbs': indexTemplate(options),
    'post.hbs': postTemplate(options),
    'partials/content-cta.hbs': '{{{html}}}\n{{> "components/member-cta"}}\n',
    'page.hbs': pageTemplate(),
    ...(options.includeDirectories ? directoryTemplates() : {}),
    'tag.hbs': archiveTemplate('tag'),
    'author.hbs': archiveTemplate('author'),
    'error.hbs': errorTemplate(),
    'assets/css/source.css': sourceCss,
    'assets/built/screen.css': css,
    'locales/en.json': JSON.stringify({
      'Topics will appear when stories are tagged.': 'Topics will appear when stories are tagged.',
      'Contributors will appear here after publication.': 'Contributors will appear here after publication.',
      'New memberships are by invitation.': 'New memberships are by invitation.',
      'Join free': 'Join free',
      'Membership is closed.': 'Membership is closed.',
      'Accept all': 'Accept all',
      'Account': 'Account',
      'All contributors': 'All contributors',
      'All stories': 'All stories',
      'Authors': 'Authors',
      'Browse topics': 'Browse topics',
      'Carousel controls': 'Carousel controls',
      'Cookie preferences': 'Cookie preferences',
      'Curated stories': 'Curated stories',
      'Default': 'Default',
      'Default text size': 'Default text size',
      'Editor’s picks': 'Editor’s picks',
      'Essential only': 'Essential only',
      'Featured posts': 'Featured posts',
      'Featured stories': 'Featured stories',
      'Larger text': 'Larger text',
      'Load more stories': 'Load more stories',
      'Loading…': 'Loading…',
      'Menu': 'Menu',
      'Mobile navigation': 'Mobile navigation',
      'Mono': 'Mono',
      'Newer stories': 'Newer stories',
      'Next stories': 'Next stories',
      'Older stories': 'Older stories',
      'On this page': 'On this page',
      'Pagination': 'Pagination',
      'Posts': 'Posts',
      'Previous stories': 'Previous stories',
      'Primary navigation': 'Primary navigation',
      'Reading': 'Reading',
      'Reading display preferences': 'Reading display preferences',
      'Related posts': 'Related posts',
      'Reset': 'Reset',
      'Sans': 'Sans',
      'Serif': 'Serif',
      'Sign in': 'Sign in',
      'Smaller text': 'Smaller text',
      'Subscribe': 'Subscribe',
      'Text size': 'Text size',
      'Topics': 'Topics',
      'Typeface': 'Typeface',
      'Latest posts': 'Latest posts',
      'Publish your first post in Ghost Admin to see it here.': 'Publish your first post in Ghost Admin to see it here.',
      'The page you are looking for may have moved or no longer exists.': 'The page you are looking for may have moved or no longer exists.',
      'Back to': 'Back to',
      'Footer navigation': 'Footer navigation',
      'Sending…': 'Sending…',
      'Change email': 'Change email',
      'Check your inbox to confirm your subscription.': 'Check your inbox to confirm your subscription.',
      'Could not send the email. Please try again.': 'Could not send the email. Please try again.',
      'Signing out…': 'Signing out…',
      'Show fewer': 'Show fewer',
      'Fewer topics': 'Fewer topics',
      'Full path': 'Full path',
      'Open next page': 'Open next page',
      'All stories loaded.': 'All stories loaded.',
      'Could not load stories. Try again or use the next page.': 'Could not load stories. Try again or use the next page.',
      'Saving…': 'Saving…',
      'Saved': 'Saved',
      'Could not save. Toggle to retry.': 'Could not save. Toggle to retry.',
      'Thank you. Your message was submitted.': 'Thank you. Your message was submitted.',
      'Could not confirm delivery. Your draft is still here. Please try again.': 'Could not confirm delivery. Your draft is still here. Please try again.',
      'Dismiss notification': 'Dismiss notification'
    }, null, 2) + '\n',
    'scripts/check.mjs': "import { fileURLToPath } from 'node:url';\nimport { reportTheme } from './theme-tools.mjs';\nif (!reportTheme(fileURLToPath(new URL('../', import.meta.url)))) process.exitCode = 1;\n",
    'scripts/zip.mjs': "import { fileURLToPath } from 'node:url';\nimport { packageTheme } from './theme-tools.mjs';\nconsole.log('Created ' + packageTheme(fileURLToPath(new URL('../', import.meta.url))).output);\n",
    'scripts/theme-tools.mjs': fs.readFileSync(themeToolPath(), 'utf8'),
    '.gitignore': 'node_modules\n*.zip\n.DS_Store\n',
    'README.md': readme(options)
  };
  if (options.style === 'css') {
    files['scripts/build.mjs'] = vanillaBuildScript;
    files['scripts/dev.mjs'] = vanillaDevScript;
  }
  if (options.style === 'tailwind') files['assets/css/ghostcn-tailwind.css'] = tailwindTheme();

  for (const [relativePath, content] of Object.entries(files)) {
    const target = resolveWithinTheme(themeRoot, relativePath);
    fs.mkdirSync(path.dirname(target), { recursive: true });
    fs.writeFileSync(target, content, 'utf8');
  }

  return { themeRoot, files: Object.keys(files) };
}

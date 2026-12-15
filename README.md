# ghostcn

<p align="center">
  <strong>The <code>shadcn/ui</code> for Ghost CMS themes.</strong><br>
  Beautiful, accessible, copy-pasteable Handlebars partials and stylesheets for modern Ghost theme development.
</p>

<p align="center">
  <a href="https://www.npmjs.com/package/ghostcn"><img src="https://img.shields.io/npm/v/ghostcn?color=6366f1&style=flat-square" alt="npm version" /></a>
  <a href="https://www.npmjs.com/package/ghostcn"><img src="https://img.shields.io/npm/dm/ghostcn?color=3b82f6&style=flat-square" alt="npm downloads" /></a>
  <a href="https://ghost.org"><img src="https://img.shields.io/badge/Ghost-%3E%3D5.0.0-15171a?style=flat-square" alt="Ghost Version" /></a>
  <a href="https://github.com/Geekbits-Org/ghost-ui/blob/main/LICENSE"><img src="https://img.shields.io/badge/license-MIT-blue?style=flat-square" alt="License" /></a>
</p>

**[Documentation](https://ghostcn.geekbits.dev)** · [Component reference](https://ghostcn.geekbits.dev/docs/components) · [Changelog](https://ghostcn.geekbits.dev/changelog)

---

## What is ghostcn?

**ghostcn** brings the modern component distribution model to **Ghost CMS**. 

Instead of installing cumbersome plugins or monolithic npm modules that lock down your markup, ghostcn injects clean, production-ready **Handlebars (`.hbs`) partials** and **CSS** directly into your theme repository. 

You own the code. You customize the classes. Zero vendor lock-in.

---

## Features

- 📦 **Theme-Native**: Directly installs raw Handlebars partials and CSS into your theme folders.
- ⚡ **Zero Latency**: Bundled offline registry ensures blazing fast installation even without internet.
- 🎯 **Interactive Multi-Select**: Run `npx ghostcn add` without arguments to select and batch-install multiple components interactively.
- 🎨 **Tailwind & Vanilla CSS**: Pre-styled with utility classes and full Vanilla CSS stylesheets with Ghost CSS custom properties.
- 🔑 **Ghost Members API**: Native support for Ghost attributes (`data-members-form="subscribe"`, Portal checkout triggers).
- 🛡️ **Theme validation**: Generated themes include offline diagnostics and official gscan validation. Validate your customized theme against your target Ghost version before shipping.

---

## Available Components

This table follows the local registry. See the [upgrade notes](docs/upgrade.md), [page recipes](docs/examples) and [VS Code snippets](docs/examples/ghostcn.code-snippets).

| Component | Description | Files |
| :--- | :--- | :--- |
| `accordion` | Zero-JS collapsible disclosure built on native details and summary elements. | `accordion.hbs`, `accordion.css` |
| `account-card` | Signed-in Ghost member profile panel with tier badge, Portal management links, sign-out action, and visitor sign-in fallback. | `account-card.hbs`, `account-card.css`, `account-card.js` |
| `alert` | An accessible status message with an optional urgent announcement. | `alert.hbs`, `alert.css` |
| `announcement-bar` | Dismissible top publication announcement bar with optional link and session persistence. | `announcement-bar.hbs`, `announcement-bar.css`, `announcement-bar.js` |
| `archive-header` | A reusable tag or author archive heading with an optional badge and image. | `archive-header.hbs`, `archive-header.css` |
| `author-card` | Author bio box featuring avatar, biography, social links, and post counts. | `author-card.hbs`, `author-card.css`, `author-card.js` |
| `author-list` | Publication authors rendered with reusable author cards. Shows up to 100 authors. Use directoryHref for a full directory. | `author-list.hbs`, `author-list.css`, `author-list-items.hbs` |
| `author-stack` | Overlapping multi-author avatar stack with linked names and optional date/reading time. | `author-stack.hbs`, `author-stack.css`, `author-stack.js` |
| `avatar` | A reusable author or user avatar with image and initials fallback. | `avatar.hbs`, `avatar.css`, `avatar.js` |
| `back-to-top` | Scroll-to-top button that reveals after scrolling past the hero and respects prefers-reduced-motion. | `back-to-top.hbs`, `back-to-top.css`, `back-to-top.js` |
| `badge` | A small non-interactive label with variants and sizes. | `badge.hbs`, `badge.css` |
| `banner-cta` | High-contrast full-width promotional call-to-action banner for membership launches, books, podcasts, or events. | `banner-cta.hbs`, `banner-cta.css` |
| `breadcrumbs` | Accessible breadcrumb navigation with Schema.org BreadcrumbList microdata for posts, tags, and authors. | `breadcrumbs.hbs`, `breadcrumbs.css`, `breadcrumbs.js` |
| `button` | A native button or link with variants, sizes and per-instance classes. | `button.hbs`, `button.css`, `button.js` |
| `callout` | Editorial callout box with semantic note, tip, warning, and danger accents. | `callout.hbs`, `callout.css` |
| `card` | A composable content card with optional heading, description and footer. | `card.hbs`, `card.css` |
| `category-section` | One-line Ghost magazine topic section rendering a header, View All link, and 3-column post grid filtered by tag slug. | `category-section.hbs`, `category-section.css`, `category-section-items.hbs` |
| `checkbox` | Accessible native checkbox with inline and card variants, optional description, and crisp tick mark. | `checkbox.hbs`, `checkbox.css` |
| `code-copy` | Progressive-enhancement copy button and language header automatically added to Ghost post code blocks. | `code-copy.hbs`, `code-copy.css`, `code-copy.js` |
| `comments-section` | Styled surface container wrapping Ghost native comments with heading and live comment count badge. | `comments-section.hbs`, `comments-section.css` |
| `contact-form` | Accessible drop-in Ghost contact form wired for Formspree, Web3Forms, or any custom POST endpoint. | `contact-form.hbs`, `contact-form.css`, `contact-form.js` |
| `cookie-banner` | Quiet GDPR-friendly cookie consent banner with localStorage persistence and a ghcn:consent custom event. | `cookie-banner.hbs`, `cookie-banner.css`, `cookie-banner.js` |
| `copy-field` | Read-only copyable field with one-click clipboard button for RSS URLs, private podcast feeds, or share links. | `copy-field.hbs`, `copy-field.css`, `copy-field.js` |
| `dialog` | Accessible native HTML dialog modal with backdrop click, Escape key close, and customizable content. | `dialog.hbs`, `dialog.css`, `dialog.js` |
| `drawer` | Accessible slide-over side panel built on native HTML <dialog> with left/right placement and backdrop blur. | `drawer.hbs`, `drawer.css`, `drawer.js` |
| `dropdown` | Accessible popover menu built on native details/summary with Escape and outside-click dismissal. | `dropdown.hbs`, `dropdown.css`, `dropdown.js` |
| `empty-state` | Reusable empty state block with icon, title, message, and optional call-to-action button. | `empty-state.hbs`, `empty-state.css` |
| `error-card` | Drop-in 404/500 error page block for Ghost error.hbs with status code, native search trigger, and home CTA. | `error-card.hbs`, `error-card.css` |
| `faq-section` | Membership FAQ with native disclosure, shareable question links and Schema.org FAQPage microdata. | `faq-section.hbs`, `faq-section.css`, `faq-section.js` |
| `feature-grid` | 3-column editorial value-proposition grid highlighting membership perks and publication benefits. | `feature-grid.hbs`, `feature-grid.css` |
| `featured-posts` | Responsive homepage hero populated from Ghost featured posts. | `featured-posts.hbs`, `featured-posts.css`, `featured-posts-items.hbs` |
| `hero` | Publication homepage hero with centered, split, editorial, and cover variants plus optional inline signup. | `hero.hbs`, `hero.css`, `hero.js` |
| `image-lightbox` | Zero-dependency zoom lightbox for Ghost Koenig image and gallery cards with keyboard navigation. | `image-lightbox.hbs`, `image-lightbox.css`, `image-lightbox.js` |
| `input` | An accessible labeled native input, with optional hint and invalid/disabled states. | `input.hbs`, `input.css`, `input.js` |
| `issue-archive` | Ultra-scannable newsletter archive index with tabular dates, titles, topic pills, and access badges. | `issue-archive.hbs`, `issue-archive.css`, `issue-archive.js` |
| `koenig-cards` | Token-aligned theme stylesheet and prose wrapper for all native Ghost Koenig editor cards (bookmark, callout, toggle, gallery, button, file, audio, product, signup, header, blockquote). | `koenig-cards.hbs`, `koenig-cards.css` |
| `load-more` | Progressive Load More pagination button that fetches the next Ghost archive page and appends post cards with zero-JS fallback. | `load-more.hbs`, `load-more.css`, `load-more.js` |
| `logo-cloud` | Minimal monochrome press and reader-organization strip for creator and newsletter landing pages. | `logo-cloud.hbs`, `logo-cloud.css` |
| `magazine-grid` | Editorial newsroom grid pairing a large featured lead story with a stacked right-hand dispatch rail. | `magazine-grid.hbs`, `magazine-grid.css` |
| `member-cta` | Context-aware member CTA for visitors, free members, paid members, and protected posts. | `member-cta.hbs`, `member-cta.css` |
| `mobile-dock` | Thumb-friendly mobile bottom navigation bar with Home, Ghost Search, Member Portal, and Top actions. | `mobile-dock.hbs`, `mobile-dock.css`, `mobile-dock.js` |
| `newsletter-form` | A native Ghost members subscription form with state handling. | `newsletter-form.hbs`, `newsletter-form.css`, `newsletter-form.js` |
| `pagination` | Accessible, responsive replacement for Ghost’s native pagination markup. | `pagination.hbs`, `pagination.css` |
| `post-card` | Post preview card with feature image, primary tag, excerpt, and reading time. | `post-card.hbs`, `post-card.css` |
| `post-carousel` | Smooth CSS scroll-snap horizontal showcase of Ghost posts with previous/next arrow controls and overlay/wide layouts. | `post-carousel.hbs`, `post-carousel.css`, `post-carousel.js`, `post-carousel-items.hbs` |
| `post-grid` | A responsive grid using post-card; pass posts from a loop, archive or get query. | `post-grid.hbs`, `post-grid.css` |
| `post-header` | Editorial post heading with tags, author metadata, reading time, and responsive feature image. | `post-header.hbs`, `post-header.css` |
| `post-list` | Compact editorial post list for newsletter archives, feeds, and sidebars. | `post-list.hbs`, `post-list.css` |
| `post-navigation` | Accessible chronological previous/next post links, with no dead links at either end. | `post-navigation.hbs`, `post-navigation.css` |
| `pricing-table` | Live Ghost tiers, prices, currencies, benefits, and progressive monthly/yearly toggle with Portal checkout. | `pricing-table.hbs`, `pricing-table.css`, `pricing-table.js`, `pricing-table-items.hbs` |
| `pull-quote` | Editorial pull quote and reader testimonial block with accent rule, optional avatar, and centered/card variants. | `pull-quote.hbs`, `pull-quote.css` |
| `radio-group` | Accessible native radio button group with default and selectable card styles. | `radio-group.hbs`, `radio-group.css` |
| `reader-controls` | Compact reading comfort toolbar letting readers adjust article font size and serif, sans, mono or publication typeface with localStorage persistence. | `reader-controls.hbs`, `reader-controls.css`, `reader-controls.js` |
| `reading-meta` | Reusable post metadata row with author, date, reading time, and optional tag or comment count. | `reading-meta.hbs`, `reading-meta.css` |
| `reading-progress` | Thin scroll-linked reading progress bar tracking article scroll depth. | `reading-progress.hbs`, `reading-progress.css`, `reading-progress.js` |
| `recommendations` | Styled editorial wrapper around Ghost native {{recommendations}} for cross-publication discovery. | `recommendations.hbs`, `recommendations.css` |
| `related-posts` | Related reading from the same primary tag, excluding the current post; recent posts when untagged. | `related-posts.hbs`, `related-posts.css`, `related-posts-items.hbs` |
| `search-trigger` | Keyboard-hinted search trigger wired directly to Ghost native Sodo Search (data-ghost-search). | `search-trigger.hbs`, `search-trigger.css`, `search-trigger.js` |
| `select` | Accessible labeled native select dropdown with custom chevron icon and filled variant. | `select.hbs`, `select.css`, `select.js` |
| `separator` | Editorial horizontal divider with solid, dashed, and labeled variants. | `separator.hbs`, `separator.css` |
| `series-nav` | Numbered multi-part series box grouping chronological Ghost posts under a shared tag and highlighting the active installment. | `series-nav.hbs`, `series-nav.css`, `series-nav.js`, `series-nav-items.hbs` |
| `share-buttons` | Accessible article share links (Copy link, Bluesky, X, LinkedIn, Email, and native Web Share). | `share-buttons.hbs`, `share-buttons.css`, `share-buttons.js` |
| `site-footer` | Publication footer with secondary navigation, social links, and Ghost attribution. | `site-footer.hbs`, `site-footer.css` |
| `site-header` | Responsive Ghost navigation with search, member actions, and an accessible mobile menu. | `site-header.hbs`, `site-header.css`, `site-header.js` |
| `skeleton` | Accessible shimmer loading placeholder presets (card, post, avatar, text) with reduced-motion support. | `skeleton.hbs`, `skeleton.css` |
| `skip-link` | WCAG keyboard-accessible "Skip to content" link hidden visually until focused via Tab. | `skip-link.hbs`, `skip-link.css` |
| `social-links` | Accessible social channel icon bar reading Ghost site accounts with optional Bluesky, GitHub, LinkedIn, YouTube, Instagram, email, and RSS. | `social-links.hbs`, `social-links.css` |
| `stat-strip` | Editorial social-proof and publication metrics strip for About and Subscribe landing pages. | `stat-strip.hbs`, `stat-strip.css` |
| `sticky-subscribe` | Scroll-triggered, session-dismissible native Ghost subscribe prompt that hides automatically for signed-in members. | `sticky-subscribe.hbs`, `sticky-subscribe.css`, `sticky-subscribe.js` |
| `subscribe-bar` | Compact single-row native Ghost members subscribe bar for headers, footers, and hero sections. | `subscribe-bar.hbs`, `subscribe-bar.css`, `subscribe-bar.js` |
| `switch` | Accessible zero-JS native toggle switch (role="switch") with default and selectable card styles. | `switch.hbs`, `switch.css`, `switch.js` |
| `table-of-contents` | Progressively enhanced h2/h3 navigation with collision-safe anchors and keyboard focus. | `table-of-contents.hbs`, `table-of-contents.css`, `table-of-contents.js` |
| `tabs` | Accessible tabbed panel switcher with underline, pills, and boxed variants plus arrow-key navigation. | `tabs.hbs`, `tabs.css`, `tabs.js` |
| `tag-bar` | Horizontal snap-scrolling topic bar populated from public Ghost tags for quick category browsing. | `tag-bar.hbs`, `tag-bar.css`, `tag-bar.js`, `tag-bar-items.hbs` |
| `tag-grid` | Public tag archive links composed from card and button primitives. | `tag-grid.hbs`, `tag-grid.css`, `tag-grid-items.hbs` |
| `tag-list` | Linked public tags for the current post, omitting internal tags and empty tag lists. | `tag-list.hbs`, `tag-list.css`, `tag-list.js` |
| `testimonial-grid` | 3-column reader testimonial and social-proof grid for membership and homepage landing sections. | `testimonial-grid.hbs`, `testimonial-grid.css` |
| `textarea` | Accessible labeled multiline textarea with optional hint, invalid, and disabled states. | `textarea.hbs`, `textarea.css`, `textarea.js` |
| `theme-toggle` | Light, dark, and system theme switcher syncing .dark-mode and .auto-color with localStorage persistence. | `theme-toggle.hbs`, `theme-toggle.css`, `theme-toggle.js` |
| `tier-comparison` | Responsive Ghost membership tier comparison matrix displaying live monthly/yearly prices, benefits, and Portal CTAs. | `tier-comparison.hbs`, `tier-comparison.css`, `tier-comparison-items.hbs` |
| `timeline` | Vertical editorial timeline for publication changelogs, company milestones, and author biographies. | `timeline.hbs`, `timeline.css` |
| `toast` | Accessible aria-live toast notification component exposing window.ghcnToast(message, variant) for site feedback. | `toast.hbs`, `toast.css`, `toast.js` |
| `tooltip` | Pure CSS hover and keyboard-focus tooltip for metadata hints, icons, and badges. | `tooltip.hbs`, `tooltip.css`, `tooltip.js` |
| `visibility-badge` | Ghost-native access indicator pill for members-only, paid-only, tier-restricted, or public posts. | `visibility-badge.hbs`, `visibility-badge.css` |

The primitives, composed blocks, dependency installation, and local playground are available in Ghostcn 1.4.0. See the [component reference](https://ghostcn.geekbits.dev/docs/components) for usage and styling parameters.

---

## Quick Start

Ghost Admin supplies the default colors and fonts. Secondary accent defaults to Follow primary. Choose a secondary preset for editorial links and labels. Explicit CLI palettes apply to all theme buttons, including signup. For separate membership colors, override `--ghcn-membership-accent` in the theme stylesheet. Ghost controls Portal and comments independently.

Use `npx ghostcn@latest create my-theme --directories` to include starter page templates for Topics, Authors, and Membership. Publish those pages in Ghost and add their URLs to navigation. Existing themes can adopt the page templates separately.

See the [upgrade guide](docs/upgrade.md) for typography, signup colors, reader settings and collection inputs.

### Create a complete Ghost theme

Start a new, production-ready theme with an interactive setup:

```bash
npx ghostcn create my-theme
```

The wizard configures Tailwind CSS or vanilla CSS, design tokens, color mode, package manager, optional components, and dependency installation. The generated theme includes Ghost templates for the home page, posts, pages, tags, and authors; responsive navigation; member flows; build scripts; and gscan validation.

New themes use Doks surfaces with the Ghost publication accent. To keep a monochrome design, select the Doks accent explicitly. Updating the CLI leaves an existing theme’s copied files unchanged.

Use recommended defaults without installing dependencies:

```bash
npx ghostcn create my-theme -y --skip-install
```

Tailwind themes include a complete Tailwind CLI build and watch pipeline. Vanilla themes include a zero-dependency CSS copy/watch pipeline. In both cases:

```bash
cd my-theme
npm run dev
```

Generated themes also include `npm test` for offline scaffold checks and `npm run validate` for official, pinned gscan validation. The validator is downloaded only when requested, keeping validator-only dependencies out of the day-to-day theme install.

`npm run dev` watches CSS; it does **not** start Ghost. To preview, place the theme folder under a local Ghost installation's `content/themes`, restart Ghost from its installation directory, activate the theme in Ghost Admin → Settings → Design → Change theme, then visit your site's URL. Follow the [local Ghost setup guide](https://docs.ghost.org/install/local/) if you do not have an installation yet. Generated starters require Ghost 5.54.1+; use Node 22.13.1+ or Node 24 for gscan (Tailwind builds need Node 20+).

Build, validate and package for a remote site:

```bash
npm test
npm run validate
npm run zip
```

The ZIP is written to `dist/<theme-name>-<version>.zip`, with runtime templates and assets at its root. It excludes dependencies, scripts, lockfiles and repository metadata. Upload it in Ghost Admin's theme picker. Re-running replaces the generated ZIP.

For an existing theme, run `npx ghostcn doctor` to check configuration, linked assets, partials and Ghost hooks. After running **your theme's build**, `npx ghostcn pack` packages it without invoking or changing its build system. Doctor is an offline diagnostic, not a replacement for gscan or browser testing.

### Styling components

For a generated Tailwind theme, customize the markup with ordinary utilities:

```handlebars
<a class="ghcn-button bg-purple-600 hover:bg-purple-700 text-white" href="#/portal/signup" data-portal="signup">Subscribe</a>
```

No `!` modifier is required to override ghostcn defaults. Component styles and primitives use Tailwind's `components` layer; utilities take precedence, even if a component stylesheet loads later. Semantic colors (`bg-primary`, `text-muted-foreground`, `border-border`, `ring-ring`) and `rounded-ghostcn` are mapped by `assets/css/ghostcn-tailwind.css`. Ghost's explicit and automatic dark modes are supported.

For **existing Tailwind v4 themes**, import the generated `ghostcn-tailwind.css` into your Tailwind source and make sure the build scans `.hbs` files. For example, when using `assets/css/source.css`:

```css
@import "tailwindcss";
@import "./ghostcn-tailwind.css";
@source "../../**/*.hbs";
```

`init` and `add` do not replace an existing theme's build pipeline. Unlayered host CSS can still override layered styles; place such host rules in an appropriate lower layer or adjust your theme deliberately. Older Tailwind builds must configure their own semantic token mappings.

Vanilla themes ship standalone CSS: edit component files or put token and selector overrides in `assets/css/source.css`. The generated build stylesheet loads after ghostcn defaults. On an existing theme, link your override stylesheet after the managed ghostcn block.

Membership components respect disabled, invite-only and self-signup settings. Paid pricing is shown only when Ghost enables paid membership, using active public tiers configured in Ghost Admin—not sample amounts or invented benefits. The starter uses `partials/content-cta.hbs` for one custom paywall; adding `member-cta` below native `{{content}}` on an existing protected post can otherwise duplicate Ghost's paywall. Follow the starter pattern rather than rendering both.

### Updating an existing ghostcn theme

Your copied files are yours; an npm update does not silently rewrite them. Back up or commit your theme first, then review changes without modifying any files:

```bash
npx ghostcn@latest diff
npx ghostcn@latest diff pricing-table --latest
npx ghostcn@latest diff pricing-table --json
```

By default, `diff` uses the bundled registry (or your configured registry). `--latest` explicitly checks the remote registry's current branch, which may be ahead of npm; a failed request is reported, not silently replaced by an older bundled version. It compares the installed baseline, your current file, and the incoming version. Review upstream changes and conflicts, then manually merge what you want. New installs record content baselines in `.ghostcn/installed.json`; older files without a baseline are labeled **untracked**, not presumed safe to overwrite. Keep this file with your theme to retain three-way comparison history.

`diff` never installs, deletes, or merges files. `add -y` still deliberately overwrites component files. Initialization regenerates tokens, so preserve your chosen palette and paths. Existing Tailwind styles from older releases are unlayered and need the new token/component CSS for ordinary utility overrides.

### 1. Initialize your Ghost Theme

Run the `init` command from the root of any Ghost theme (must have `engines.ghost` in its `package.json`):

```bash
npx ghostcn init
```

Or pass `-y` to use default paths non-interactively:
```bash
npx ghostcn init -y
```

This prompts you to choose your styling system (`tailwind` or `css`), base color palette (`zinc`, `slate`, `stone`, `gray`, `neutral`), accent color (`ghost` native dynamic accent, `indigo`, `violet`, etc.), and border radius (`none`, `sm`, `md`, `lg`, `full`).

It generates `assets/css/ghostcn.css` with semantic design tokens, creates `components.json`, and adds a managed stylesheet block to `default.hbs`:
```json
{
  "$schema": "https://ghostcn.com/schema.json",
  "style": "tailwind",
  "theme": {
    "baseColor": "zinc",
    "accentColor": "ghost",
    "radius": "0.5rem"
  },
  "aliases": {
    "partials": "partials/components",
    "styles": "assets/css/components"
  },
  "cssFile": "assets/css/ghostcn.css"
}
```

The CLI keeps the token stylesheet and every installed component stylesheet linked automatically:
```handlebars
{{!-- ghostcn:styles:start --}}
<link rel="stylesheet" href="{{asset "css/ghostcn.css"}}" />
{{!-- Component styles are added here by `ghostcn add` --}}
{{!-- ghostcn:styles:end --}}
```

If a theme uses a layout other than `default.hbs`, the CLI leaves the layout untouched and prints the link you need to add manually.

### 2. Browse Components

List all available components in the registry:

```bash
npx ghostcn list
```

### 3. Add Components

Add a specific component:
```bash
npx ghostcn add newsletter-form
```

Add multiple components in one command:

```bash
ghostcn add button card badge input alert post-grid author-list tag-grid archive-header
```

For existing files, the spinner pauses before a single overwrite decision per requested component. Enter / N preserves them and continues with the rest; Y replaces that component's existing files. Ctrl+C cancels the remaining work (earlier installs are not rolled back). Review `ghostcn diff <name>` before replacing customizations.

For scripts or a quick safe re-run, `ghostcn add button card --skip-existing` installs missing files and preserves existing ones without prompts. Without a terminal, existing files are also preserved and the CLI prints review/replacement directions. Use `--yes` only for deliberate replacement; do not combine it with `--skip-existing`.

Or run `add` without arguments to pick interactively from a checklist:
```bash
npx ghostcn add
```

To overwrite existing files without prompts:
```bash
npx ghostcn add pricing-table -y
```

### 4. Use in your Templates

Include the installed partial anywhere in your Handlebars templates:

```handlebars
{{!-- Newsletter Form --}}
{{> "components/newsletter-form" title="Subscribe to our Newsletter"}}

{{!-- Pricing & Membership Table --}}
{{> "components/pricing-table" title="Choose your membership plan"}}

{{!-- Author Card --}}
{{#primary_author}}
    {{> "components/author-card"}}
{{/primary_author}}

{{!-- Post Loop --}}
{{#foreach posts}}
    {{> "components/post-card"}}
{{/foreach}}
```

### 5. Style each instance without changing the shared component

Every component accepts `class` for its root element. Optional named slots style specific parts **inside** a component: `buttonClass` styles its theme-owned buttons, while `cardClass` styles nested pricing/featured cards. These are ordinary class strings, not new CSS syntax, and work with Tailwind or your own vanilla CSS.

```handlebars
{{> "components/pricing-table"
    class="mx-auto my-12 w-full max-w-md"
    cardClass="rounded-2xl bg-card p-8 shadow-lg"
    buttonClass="bg-purple-600 hover:bg-purple-700 text-white"
}}

{{!-- Another independent instance; the shared partial stays unchanged --}}
{{> "components/pricing-table"
    class="mx-auto max-w-6xl"
    cardClass="rounded-lg p-4 shadow-none"
    buttonClass="bg-emerald-600 hover:bg-emerald-700 text-white"
}}

{{> "components/newsletter-form"
    class="max-w-lg p-4 shadow-none"
    inputClass="rounded-xl"
    buttonClass="rounded-xl bg-purple-600 text-white"
}}

{{#foreach posts}}
    {{> "components/post-card" class="rounded-xl shadow-none" titleClass="text-2xl"}}
{{/foreach}}
```

All components keep their semantic identity classes and default CSS. Defaults live in the component layer for Tailwind, so normal utilities override them without `!` modifiers or a class-merging helper. Keep `npm run dev` running; classes must appear as complete literal strings in scanned `.hbs` files (do not construct `bg-{{color}}-600`). If you pass classes from runtime data, include their complete names in a scanned source or explicitly safelist them with Tailwind's `@source inline()`.

| Component | Root | Additional styling parameters |
| --- | --- | --- |
| `pricing-table` | `class` | `titleClass`, `gridClass`, `cardClass`, `buttonClass`, `cardTitleClass`, `descriptionClass`, `priceClass`, `benefitsClass` |
| `newsletter-form` | `class` | `titleClass`, `descriptionClass`, `formClass`, `inputClass`, `buttonClass` |
| `post-card` | `class` | `imageClass`, `contentClass`, `titleClass`, `descriptionClass`, `metaClass`, `footerClass` |
| `author-card` | `class` | `avatarClass`, `contentClass`, `titleClass`, `descriptionClass`, `metaClass` |
| `site-header` | `class` | `innerClass`, `navClass`, `buttonClass` |
| `site-footer` | `class` | `innerClass`, `navClass`, `socialClass` |
| `featured-posts` | `class` | `titleClass`, `gridClass`, `cardClass`, `contentClass` |
| `pagination` | `class` | `buttonClass`, `statusClass` |
| `post-header` | `class` | `titleClass`, `descriptionClass`, `metaClass`, `imageClass` |
| `member-cta` | `class` | `titleClass`, `descriptionClass`, `buttonClass` |
| `related-posts` | `class` | `titleClass`, `gridClass`, `cardClass`, `cardTitleClass`, `imageClass`, `contentClass`, `descriptionClass` |
| `post-navigation` | `class` | `cardClass`, `titleClass`, `labelClass` |
| `table-of-contents` | `class` | `titleClass`, `listClass`, `linkClass` |
| `tag-list` | `class` | `listClass`, `linkClass` |

Slots only affect elements that render for the current content/member state. `buttonClass` applies to all theme-owned buttons in that component, not individual monthly/yearly actions and not Ghost-generated search/Portal/comments UI. Use scoped descendant selectors for more granular targeting. Root `class` does not automatically recolor children that have their own colors; use the corresponding slot. To customize pagination at the call site, use `{{> "pagination" pagination class="my-pagination"}}`; the native `{{pagination}}` helper retains its default appearance.

### Pair custom backgrounds with foregrounds

Default semantic surfaces (`bg-card text-card-foreground`) follow Light/Dark/Auto. Arbitrary background utilities do **not** select a matching text color automatically. For example, `bg-purple-50` alone leaves dark-mode foreground tokens white. Always pair custom surfaces and text, including their dark variants:

```handlebars
{{> "components/pricing-table"
    class="mx-auto my-12 max-w-5xl"
    cardClass="rounded-2xl bg-purple-50 text-purple-950 dark:bg-purple-950 dark:text-purple-50 p-8 shadow-lg"
    buttonClass="bg-purple-600 text-white hover:bg-purple-700"
}}
```

Pricing titles, descriptions, benefits, prices, and billing intervals inherit the card's local text color; use their named slots for individual overrides. Standalone cards use the same pairing on `class`, not `cardClass`. For vanilla custom surfaces, set **both** `background` and `color` on your own class. Review contrast in every color mode; arbitrary custom colors are not automatically contrast-corrected.

For vanilla CSS, pass custom class names and define them in your theme-owned `assets/css/source.css`:

```handlebars
{{> "components/pricing-table" class="membership" cardClass="membership-card" buttonClass="membership-button"}}
```

```css
.membership { max-width: 40rem; }
.membership .membership-card { border-radius: 1.5rem; box-shadow: 0 8px 24px #0002; }
.membership .membership-button { background: #7c3aed; color: white; }
```

Load custom CSS after component styles and match selector specificity where needed. Re-adding a component with `-y` still overwrites its copied partial/CSS, but **not** the calling page template or `source.css`. Back up first when upgrading old customized partials. Existing installations must merge or re-add the new partials to gain these parameters; updating the CLI alone does not rewrite your theme. A future component release may still require migration if it changes or removes a documented slot.

---

## Project Structure

```text
ghostcn/
├── packages/
│   └── cli/                # ghostcn CLI (Commander, Prompts, TypeScript, tests)
├── registry/
│   ├── index.json          # Registry catalog index
│   └── components/         # Component manifests and templates
├── example-theme/          # Sample Ghost theme showing integration
└── .github/workflows/      # Automated CI pipeline
```

---

## Development & Testing

### Composable components

Every component still accepts `class`. A standalone button or card uses `class` for itself; `cardClass` and `buttonClass` belong only to blocks containing those elements. Primitives support `size="sm|default|lg"`. Their supported variants are:

| Component | Variants |
| :--- | :--- |
| `button` | `default`, `secondary`, `outline`, `ghost`, `destructive`, `link` |
| `card` | `default`, `secondary`, `outline` |
| `badge` | `default`, `secondary`, `outline`, `destructive` |
| `input` | `default`, `filled` |
| `alert` | `default`, `secondary`, `outline`, `destructive` |

Unknown variants/sizes fall back to `default`. Existing components do not gain invented variant parameters. Pass booleans as `disabled=true`, not `disabled="false"` (a nonempty string is truthy in Handlebars).

```handlebars
{{> "components/button" text="Subscribe" href="#/portal/signup" dataPortal="signup"
    variant="outline" size="sm" class="bg-purple-600 hover:bg-purple-700 text-white"
}}

{{#> "components/card" heading="Join the publication" class="mx-auto max-w-md p-8"}}
    <p>Your own content, in your own template.</p>
    {{> "components/button" text="Learn more" href="/about/" class="rounded-xl"}}
{{/components/card}}

{{> "components/input" label="Email" type="email" name="email" required=true
    hint="Used for replies only" hintId="contact-email-hint" inputClass="rounded-xl"
}}

{{> "components/post-grid" posts=posts heading="Latest stories" cardClass="rounded-xl"}}
{{> "components/author-list" heading="Our authors"}}
{{> "components/tag-grid" heading="Topics" cardVariant="outline"}}
{{#tag}}{{> "components/archive-header" eyebrow="Topic" archiveImage=feature_image}}{{/tag}}
```

Use ordinary CSS classes instead of utilities in vanilla themes, with your stylesheet loaded after component defaults. Variants deliberately use low-specificity selectors. `input`'s root class styles the field wrapper; `inputClass` targets the control. Each label wraps its input, so no ID is required; provide a **unique** `hintId` with `hint` for an accessible help-text association. These inputs do not submit to Ghost by themselves. Use `newsletter-form` for native member signup.

Cards accept escaped `body` text or a trusted Handlebars partial block as above—never pass untrusted raw HTML. Partial calls follow normal Handlebars context inheritance: explicitly set/reset nested parameters (e.g. `class=""`, `variant="default"`) when you don't want an outer card's values. Button `href` values must come from trusted theme code or Ghost URLs; HTML escaping is not URL sanitization. Disabled links have no `href` or Portal action. Alerts default to `role="status"`; use `urgent=true` only for urgent dynamic announcements.

Adding a composed block installs missing dependencies first. **Existing dependency files are preserved even with `add -y`.** To replace a dependency deliberately, add that component explicitly. Requested root components use one overwrite decision each; Enter preserves existing files and continues. Custom partial aliases under `partials/` are reflected in nested references. Review `ghostcn diff` before merging updates.

`author-list` and `tag-grid` query up to 100 records; they are compact discovery blocks, not paginated directories. Use a custom paginated Ghost query with the reusable cards for larger archives. `post-grid` renders the collection you pass. Empty collections render nothing unless the block receives `emptyText`.

### Local playground

From your **theme directory**:

```bash
npx ghostcn@latest add tag-grid --skip-existing
npx ghostcn@latest playground
```

Open the printed localhost URL. The playground reads your installed partials and layout's local stylesheet links, shows controls for supported parameters, and reloads when theme files change. Keep `npm run dev` running in another terminal. Tailwind classes typed only into a preview field are not compiled automatically: add complete class literals to a scanned `.hbs` file first. Preview controls are temporary; copy the generated usage into your theme to save it.

The server binds to loopback only, rejects writes and unsafe/symlinked paths, and sandbox-previews synthetic data. It does not start Ghost, send emails, perform payments or change your theme files. Custom Ghost helpers, real query results, Portal, comments, access control and the rest of your theme must still be tested in Ghost. Stop with Ctrl+C.

The real-Ghost browser suite builds both styling systems in Light/Dark/Auto, exercises desktop/mobile layouts, reading navigation, real comments, and visitor/free/paid access. It runs an isolated database and content directory; it never changes your installed publication. See [the regression setup](tests/e2e/README.md) for prerequisites, commands, and coverage boundaries.

```bash
# Install dependencies
npm install

# Build CLI and bundle registry
npm run build

# Run automated tests
npm test

# Local playground UI and legacy documentation preview checks
npm run docs:build
npm run docs:check
npm run docs:browser
npm run test:playground

# Verify theme compatibility with Ghost validator
cd example-theme
npx gscan .
```

---

## Troubleshooting

### Clearing npx cache
If you've previously run an older version of `ghostcn`, npx may cache it locally. To always run the latest version:
```bash
npx ghostcn@latest <command>
```

---

## License

MIT © [Geekbits Org](https://github.com/Geekbits-Org)

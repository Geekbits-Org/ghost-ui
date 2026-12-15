# Changelog

## 1.9.0 — 2026-12-15

- **Publication directory templates (`--directories`):**
  - Added `ghostcn create <name> --directories` to scaffold `page-{topics,authors,membership}.hbs`, `custom-{topics,authors,membership}.hbs`, and a shared `partials/publication-page.hbs` supporting public topics, contributors, and every Ghost membership state (closed, invite-only, free, paid, signed-in).
- **Ghost-native fonts, accent contrast, and unified token rhythm:**
  - Defaulted new themes to Ghost Admin typography (`Ghost fonts`, keeping `Modern sans`, `Editorial serif`, and `Classic mono` presets) and Ghost's publication accent (`accentColor: "ghost"`, fallback `#385bc6`).
  - Added the `secondary_accent` custom setting (`Follow primary`, `Vermilion`, `Forest`, `Indigo`, `Monochrome`) for editorial links, category pills, and reading progress without recoloring primary buttons.
  - Added automatic CSS luminance contrast adaptation (`--ghcn-link`, `--ghcn-mark`, and `--primary-foreground` / `--ghcn-membership-foreground`) using `light-dark()`, relative `xyz-d65` color math, and `contrast-color()` progressive enhancement while preserving hand-tuned preset palettes and supporting explicit `--ghcn-membership-accent` overrides.
  - Expanded design tokens (`--ghcn-space-*`, `--ghcn-weight-*`, `--ghcn-leading-*`, `--ghcn-tracking-*`, `--ghcn-font-*`, `--ghcn-radius-button/field`, `--ghcn-container-width`, `--ghcn-article-width`), removed hardcoded `font-size` overrides shadowing `--ghcn-title-*`, and preserved exact fractional pixel fallbacks in component stylesheets.
- **Publication composition & `useProvided=true` collection layouts:**
  - Added `useProvided=true` support with single-source companion `*-items.hbs` partials across 10 `#get`-based components (`author-list`, `tag-grid`, `tag-bar`, `featured-posts`, `post-carousel`, `category-section`, `related-posts`, `series-nav`, `pricing-table`, `tier-comparison`) so caller-supplied collections (including empty arrays) render without a second Ghost query.
  - Added `lead=true`, `imageSizes`, and footer block overrides to `post-card`; `startAt` and `postLimit` to `post-grid`; `hideMeta`, `naturalImage`, `imageSizes`, `fetchpriority="high"`, and byline blocks to `post-header`; and `mobile` block context to `site-header`.
- **Behavior, i18n, and bundling improvements:**
  - Extracted standalone `reader-controls.js` (publication-font default, `mono` option, cross-tab `storage` sync, full `localStorage` reset) and `table-of-contents.js` (`minHeadings`, `minWords`, `collapsible`).
  - Added `window.ghcnCookiePreferences.register(start)` with revocation cleanup and cross-tab sync to `cookie-banner`; `feedId`, `[data-ghcn-feed-end]` markers, and `ghcn:appended` events to `load-more`; device-only `storageKey` to `switch`; JSON error checks and idempotency guards to `contact-form`; and identical-body JS deduplication to `bundleThemeAssets`.
  - Expanded Ghost `{{t "..."}}` localization strings across navigation, reading, pagination, and cookie components with updated starter `locales/en.json`.

## 1.8.0 — 2026-12-13

- Added **15 new Ghost-native components** (bringing the registry from 69 to **84 components**):
  - **Publishing & Editorial (6):** `load-more`, `category-section`, `post-carousel`, `recommendations`, `issue-archive`, and `koenig-cards` (token-aligned stylesheet and prose wrapper for all native Ghost Koenig editor cards).
  - **Membership & Landing (5):** `feature-grid`, `testimonial-grid`, `banner-cta`, `contact-form`, `logo-cloud`.
  - **Primitives & Layout Polish (4):** `drawer`, `copy-field`, `toast`, `cookie-banner`.
- **Whole-library interaction, accessibility, and mobile upgrade:**
  - Coordinated fixed mobile overlays (`mobile-dock`, `cookie-banner`, `sticky-subscribe`, `toast`, `back-to-top`) via `--ghcn-dock-space` and `inert` so controls never overlap or trap keyboard focus.
  - Added safe, honest empty defaults across promotional and form components, restricted-signup protection (`allow_self_signup` / `members_invite_only`), `srcset` responsive images on editorial covers, container-query responsiveness (`tier-comparison`, `post-grid`, `subscribe-bar`, `newsletter-form`), `forced-colors` support, RTL flips, tactile `:active` feedback, and consolidated single `@media (prefers-reduced-motion: reduce)` rules.
  - Extracted 21 `DOMContentLoaded`-guarded, CSP-safe behavior scripts with localized `data-label-*` hooks and Ghost `{{t "..."}}` i18n support plus starter `locales/en.json` scaffolding.
- **Ghost Admin custom settings & asset bundling:**
  - Expanded starter `config.custom` with `color_scheme`, `typography`, `content_width`, `show_publication_cover`, `show_post_author`, and `footer_copyright` wired into templates and CSS.
  - Added reversible `bundle` / `unbundle` commands in `theme-tools.mjs` (collapsing component CSS/JS into `assets/built/ghostcn.bundle.{css,js}` while keeping `theme-toggle.js` early in `<head>`), `ghostcn add --dry-run`, `ghostcn diff --summary / --json / --patch`, and expanded `doctor` template checks.

## 1.7.0 — 2026-11-29

- Added **38 new Ghost-native components** (bringing the registry from 31 to **69 components**):
  - **UI Primitives (14):** `callout`, `tabs`, `dialog`, `dropdown`, `separator`, `empty-state`, `textarea`, `select`, `checkbox`, `switch`, `radio-group`, `tooltip`, `timeline`, `skeleton`.
  - **Editorial & Publishing (13):** `hero`, `magazine-grid`, `tag-bar`, `post-list`, `author-stack`, `reading-meta`, `reader-controls`, `series-nav`, `pull-quote`, `comments-section`, `code-copy`, `image-lightbox`, `back-to-top`.
  - **Membership & Conversion (6):** `subscribe-bar`, `sticky-subscribe`, `tier-comparison`, `account-card`, `faq-section`, `stat-strip`.
  - **Layout & Accessibility (5):** `search-trigger`, `social-links`, `mobile-dock`, `error-card`, `skip-link`.
- Upgraded core editorial components to a cleaner frameless magazine aesthetic: frameless `post-card` with pill tags and `16/10` zoom covers, true responsive 3-column `post-grid` and `related-posts` grids (no single-post full-width stretch), 2-column split `newsletter-form`, centered `author-card`, single-page-hiding `pagination`, and footer-aware `sticky-subscribe`.
- Verified **0 errors / 0 warnings** under `gscan@6.4.2` for Ghost 6.x (including `{{#> @partial-block}}` compliance across `pull-quote` and `tooltip`).
- Added the flagship **Folio** showcase theme (`themes/folio`) with 3 switchable Ghost Admin homepage layouts, Sidebar TOC + Classic post layouts, and 6 custom Ghost Editor templates.

## 1.6.0 — 2026-11-25

- Added 8 new Ghost-native components (bringing the registry to 31): `avatar`, `accordion`, `theme-toggle`, `announcement-bar`, `reading-progress`, `share-buttons`, `breadcrumbs`, and `visibility-badge`.
- Added a progressive **Monthly / Yearly** billing toggle with automatic savings badge to `pricing-table` (`pricing-table.js`), while preserving full zero-JS fallback.
- Upgraded destructive and accent color tokens across all palettes to WCAG AA+ contrast in light and dark modes, and added `--success` / `--success-foreground` tokens.
- Replaced raw Unicode symbols (`✓`, `✕`, `📍`) with inline SVGs, fixed `rem` → `px` host-independent scaling, fixed `site-footer` RSS URL normalization, `site-header` mobile action layout, `post-header` separator, `pricing-table` empty-tier/aria-label handling, and added `error.hbs` + `overflow-x: clip` to generated starters.
- Hardened `ghostcn doctor`, `pack`, `diff`, `init`, `create`, and `list`: dangling-symlink protection, DEFLATE ZIP compression, packing of `locales/`, `members/`, and `routes.yaml`, CRLF-safe contextual 3-line colorized diffs, and categorized `ghostcn list`.
- Upgraded `ghostcn playground` with responsive viewport switching, protected-post paywall (`access=false`) and `free-only` previews, live debounced inputs, copyable Handlebars snippets, and instant shutdown.

## 1.5.0 — 2026-11-08

- New themes default to the Doks palette, monochrome controls, and 10px radius. Other palette and accent choices remain available.
- Components share a type scale, spacing, surfaces, and control dimensions in vanilla CSS and Tailwind. Featured stories use the same image-and-content treatment as post cards, with a larger lead story.
- The table of contents uses a quiet reading rail, tracks the active heading, and supports an opt-in sticky sidebar on desktop.
- Membership tiers share a compact layout with a clear primary action, a quieter yearly option, and aligned benefits and prices.
- Updated components include fallbacks for older theme token files. Review `ghostcn diff` before replacing any copied files; existing themes are not restyled automatically.

## 1.4.1

- Point the npm homepage, CLI help, and generated theme README to [ghostcn.geekbits.dev](https://ghostcn.geekbits.dev).
- Ship a short npm quick-start README that links to the hosted guides. The CLI, component registry, and runtime assets are still bundled; the docs site is not.

## 1.4.0 — 2026-10-04

- Fixed variadic `add` arguments so every requested component is processed, with deduplication and an accurate installed/preserved/failed summary. Reinstall prompts pause the spinner, explain Enter/N/Y/Ctrl+C, and apply one decision per component. Added safe noninteractive `--skip-existing` behavior.
- Registry request deadlines now cover JSON response bodies as well as headers; install and read-only diff share the bounded request helper.
- Pricing text inherits each card's local foreground, with granular title/description/price/benefit slots. Corrected custom surface examples to pair background/text colors in Light/Dark/Auto, and added browser contrast regressions.

- Added `button`, `card`, `badge`, `input`, and `alert`, with universal root classes, documented variants/sizes and native accessible states. Cards accept trusted nested Handlebars template blocks or escaped text.
- Added `post-grid`, `author-list`, `tag-grid`, and `archive-header`, reusing existing cards and new primitives with forwarded per-instance styling slots.
- Added dependency-first installation with whole-graph preflight, cycle/collision checks and custom partial-alias rewriting shared with diff. Existing dependencies remain untouched even when overwriting the requested root block.
- Added read-only loopback `ghostcn playground [--port 4190]` using installed files, supported-parameter controls, synthetic membership previews, usage snippets and change-triggered reload. It shares its demo renderer with documentation, not production Ghost rendering.
- Added primitive, dependency, playground HTTP/UI and real-Ghost regression coverage.

### Reading components, safe diffs, and documentation

- Added `related-posts`, `post-navigation`, `table-of-contents`, and `tag-list`, with universal root classes and documented internal styling slots for Tailwind and vanilla CSS.
- Reading components exclude the current story, hide internal tags, omit unavailable neighbors and empty results, and support repeated differently styled instances.
- The TOC progressively enhances article H2/H3 headings, excludes editor-card UI headings, creates collision-safe anchors, and moves keyboard focus to the selected heading. Its deferred script is automatically linked in the default layout; other layouts receive manual linking instructions.
- Added read-only `ghostcn diff [component]` with summary/JSON output, explicit remote `--latest` comparisons, installed content baselines, local-edit/conflict detection, and bounded line diffs. No automatic overwrite or merge is performed.
- Installer and comparison share target resolution; unsafe and symlinked targets are rejected before writes. Skipped customizations do not become fabricated upstream baselines.
- Added registry-driven documentation and customization previews for all 14 components, with setup, integration, and safe-update guides. The review website remains owner-private.
- Added an isolated real-Ghost Chromium suite and CI job covering both styling systems, Light/Dark/Auto, desktop/mobile, Koenig cards, native comments, signed free/paid-member access, and disabled/invite-only membership. Payment/email writes are blocked; this is not live payment or codec validation.

### Migration

Updating the CLI does not replace existing component files. Commit your theme and run `ghostcn diff`; manually merge selected changes. Legacy installations without `.ghostcn/installed.json` are reported as untracked. Keep the baseline file with your theme. `add -y` remains an intentional overwrite, not a conflict-resolving update.

## 1.3.0 — prepared in Git; included in 1.4.0 on npm

- All 10 components accept per-instance root `class`, with documented slots for internal cards, grids, titles, content, inputs and theme-owned buttons where applicable.
- Styling parameters remain bound to the caller through Ghost `get`, `foreach` and author contexts. Multiple differently styled instances remain independent; class values are HTML-escaped.
- Visual defaults for newsletter, author and post cards now live in component CSS, avoiding conflicting default Tailwind utilities. No custom Ghost helper or runtime dependency is needed.
- Featured blocks no longer use a fixed heading ID, making repeated instances accessible without duplicate identifiers.
- Added registry slot metadata, usage examples for Tailwind/vanilla, and regression coverage for nested contexts, styling overrides and reinstallation preserving call-site styles.
- Existing copied components need a deliberate merge/re-add to gain parameter support. Theme-owned template/CSS customizations remain outside component overwrite targets.

## 1.2.0 — 2026-10-01

- Ordinary Tailwind utilities now override component defaults without important modifiers. Every Tailwind stylesheet declares consistent layer order, preserving defaults against preflight regardless of link order.
- Generated Tailwind themes expose semantic colors/radius and Ghost light, dark and OS-following variants. Vanilla themes remain standalone and load custom theme styles after component defaults.
- Pricing reads active public Ghost tiers, currency, monthly/yearly prices and benefits, with tier-specific Portal checkout links. No sample prices or invented benefits.
- Membership UI respects disabled, invite-only, self-signup and paid-members settings. Newsletter forms use Portal when signup terms require a checkbox.
- Newsletter success/error messages are no longer blocked by Tailwind's hidden utility. Email inputs have repeat-safe accessible labels and status announcements.
- Generated themes use one custom paywall partial for protected content, preserving Ghost's access control and public preview.
- Starter CSS keeps Ghost's native comments iframe transparent in dark mode, avoiding an opaque white canvas behind light discussion text. The compatibility rule targets comments only, in both Tailwind and vanilla starters.
- Added `ghostcn doctor` for offline configuration, asset, partial and stylesheet checks, and `ghostcn pack` for runtime-only ZIPs.
- Generated themes include `npm run zip` (build then package), clearer local Ghost activation instructions, upload steps, and customization guidance. Starters require Ghost 5.54.1+; their package metadata specifies build-time Node requirements.
- Added real Tailwind compilation, rendered membership-state and packaging regression tests, plus an isolated release preview/validator harness.

### Existing themes

Updating the npm CLI does not rewrite copied theme files. Back up your theme, compare a freshly generated theme, and merge deliberately. Rerunning init regenerates tokens; re-adding components with `-y` overwrites component customizations. Existing Tailwind themes need their own working `.hbs` build and should import the generated `ghostcn-tailwind.css` for v4 semantic utilities. Unlayered host rules can still outrank layered CSS.

### Validation scope

Validated generated Tailwind/vanilla themes and their ZIPs against Ghost 6 using gscan 6.4.2, and their folders against Ghost 5. Browser checks cover desktop/mobile, keyboard navigation, explicit/automatic dark mode, rendered membership states and newsletter states; Casper CSS was checked in vanilla mode at its 10px root font. Native comments were checked using a live public Ghost post with both starter styles in Light, Dark and preview-simulated Auto light/dark preferences. No live Stripe payment or member email was sent. The comments correction was also applied and rebuilt in the local `publish` test theme without changing Ghost settings.

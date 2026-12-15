# Ghostcn 1.9.0 upgrade guide

Local templates stay yours. Updating the CLI does not rewrite copied files in an existing theme; use `ghostcn diff` to review incoming changes before merging.

## Publication pages and design updates

With Ghostcn 1.9.0+, a new starter can include three publication page templates and their component dependencies:

```sh
npx ghostcn@latest create my-publication --directories
```

Publish pages at `/topics/`, `/authors/` and `/membership/` in Ghost Admin and add their URLs to navigation. For a translated or custom URL, select the matching custom template on the page. A theme cannot create those records. Existing assignments named `custom-topics`, `custom-authors` and `custom-membership` work. The templates print the page body once and use the custom excerpt when the body is absent. Public topics and contributing authors are sorted and capped at 100 each. For larger collections, add pagination or use a dedicated route. Membership adapts to closed, invitation-only, free, paid and signed-in states. A stored price alone does not enable checkout.

### Upgrading a customized theme

1. Save the current theme and its installed manifest. Generate a separate starter with the same CSS mode. Compare its `assets/css/ghostcn.css`, `assets/css/source.css`, `default.hbs`, settings in `package.json`, locale file and `scripts/theme-tools.mjs` before merging. Adding a partial alone leaves these files unchanged.
2. To adopt directories, copy the three `page-*.hbs` and three `custom-*.hbs` entries plus `partials/publication-page.hbs`. Add `tag-grid`, `author-list`, `account-card`, `subscribe-bar`, `pricing-table` and `member-cta`. Keep any existing route or template customizations.
3. Review changed components with `ghostcn add <name> --dry-run`. Check local edits before overwriting. Rebuild CSS and recreate bundles after changing any installed component. Bundling now includes identical script bodies once. Test the resulting ZIP against Ghost with populated and empty content.

### Fonts, rhythm and signup colors

The starter inherits Ghost Admin typography through the default Ghost fonts option. Modern sans, Editorial serif and Classic mono remain explicit presets. For a custom pairing, define the appropriate roles in your theme stylesheet after the token file.

```css
:root {
  --ghcn-font-heading: Georgia, serif;
  --ghcn-font-prose: Georgia, serif;
  --ghcn-font-ui: system-ui, sans-serif;
  --ghcn-title-section: clamp(1.5rem, 3vw, 2rem);
  --ghcn-grid-gap: 1.25rem;
  --ghcn-section-space: clamp(2rem, 5vw, 4rem);
}
```

Display, section and card headings also accept `--ghcn-font-display`, `--ghcn-font-section` and `--ghcn-font-card`. Reader size and font are separate device preferences. Reset clears both.

### Accent colors and overrides

Ghost Admin supplies the default primary color for new themes. Primary controls, including signups, share that color. In current browsers, link colors adapt to the background and button labels switch between black and white. Check older browsers manually with very pale or dark colors. Status colors, neutral text and editor-chosen card colors keep their own roles.

Leave **Secondary accent** at **Follow primary** for a single brand palette. Vermilion, Forest, Indigo and Monochrome change editorial accents such as links, category labels and reading progress. Primary actions keep the chosen primary. Set `--ghcn-secondary-accent` in your own stylesheet for a custom highlight when the setting is Follow primary.

An explicit CLI palette such as orange or doks applies to every theme-owned primary button. Its preset focus ring, accent surface and primary ink remain available. Ghost still controls Portal and the comments frame separately. To use Ghost’s brand for membership actions only, put this rule after the theme colors.

```css
:root, .dark, .dark-mode, [data-theme="dark"], .auto-color {
  --ghcn-membership-accent: var(--ghost-accent-color, var(--primary));
}
```

You may also set `--ghcn-membership-foreground` explicitly for your palette. When upgrading an existing site that used the former monochrome starter, choose `ghost` for `theme.accentColor` in the reference starter and merge its generated color rules. Include the new `secondary_accent` field from package.json and the `data-ghcn-secondary` attribute from default.hbs. Existing copied styles stay under your control.

### Collection layouts

The ten components that support `useProvided` each install a companion partial ending in `-items.hbs`. Keep the component and its companion together when copying manually. Edit the companion to change the layout once for both queried and supplied data. For example, `series-nav.hbs` handles chapter selection while `series-nav-items.hbs` contains the navigation markup. Ghost CN installs, tracks and aliases these files together.


### Composing a publication

* Use `lead=true` on a single post card for its H1 and priority image. Omit a separate page H1 in that layout. Follow it with `{{> "components/post-grid" startAt=2}}` when a second story exists. Start at one on later pages. The optional `postLimit` applies after the one-based start.
* Pass `useProvided=true` with a named collection to avoid a second request. Pass `tags` to tag-grid or tag-bar, `authors` to author-list, `tiers` to pricing-table or tier-comparison, and `posts` to featured-posts, post-carousel, category-section, related-posts or series-nav. Filter, order and exclude the current story in the caller where appropriate. Empty supplied arrays stay empty. Omit the flag for the standalone query.
* For multiple feeds, pass a unique `feedId` to load-more and render the partial after its feed on every page, including the final page. Use a specific target selector when lists have different structures. The feed emits a bubbling `ghcn:appended` event with new nodes in `event.detail.items`.
* A block invocation of site-header receives `mobile` for each action location. Give nested controls unique IDs. Post-header supports `hideMeta`, `naturalImage`, `imageSizes` and a byline block. In the long-read example, install koenig-cards and use `minHeadings`, `minWords` and `collapsible` to avoid a long contents box before a short article.
* Use a switch’s `storageKey` for a local preference and `saveKey` for persistence supplied by the host. After cookie-banner initializes, pass a start function to `window.ghcnCookiePreferences.register(start)`. Return a cleanup function from start for withdrawal. The registration returns an unsubscribe function. Services still need publisher-specific integration.

## Inspect the changes first

Build the checkout with `npm run generate:registry` and `npm run build`. Use the checkout's built CLI from your development theme directory. The examples assume `ghostcn` points to that CLI. You can substitute `node /path/to/ghost/packages/cli/dist/index.js`.

```sh
ghostcn add newsletter-form --dry-run
ghostcn diff --summary
ghostcn diff newsletter-form --json
ghostcn diff newsletter-form --patch > newsletter.patch
git apply --check newsletter.patch
```

The dry run lists target files, dependencies, sizes and conflicts. JSON includes the recorded baseline, local content and incoming files when available. The default comparison reads the bundled registry. Use `--latest` to compare with the registry on main or `--ref <version-tag-or-full-SHA>` to select a Git revision.

Review the patch before applying it. It can remove local edits. For a reviewed patch in a Git checkout, use `git apply newsletter.patch` and `git apply -R newsletter.patch` to reverse that patch before making additional edits. Patches cover component files. The installer also manages theme links and history. Preserve your local work before allowing a replacement. Review any newly required script links if merging by hand.

## Call sites to review

| Component | Previous assumption | Current usage |
| --- | --- | --- |
| radio-group | Multiple groups could share a default field name. | Supply a different name per question, such as `name="cadence" selected="2"`. |
| skip-link | The target might be absent. | Keep `id="main-content" tabindex="-1"` on main or set the link’s href. |
| contact-form | A visible form could lack a delivery service. | Pass a working POST action or a contactHref. The optional asyncSubmit flag expects a service that returns a successful HTTP status on acceptance. |
| series-nav | Any primary tag could be used as a series. | Set seriesSlug or explicitly opt into usePrimaryTag. Add archiveHref for series over 100 installments. |
| load-more | A custom selector could be required for post-list. | Standard feeds use data-ghcn-feed. Supply a unique target selector for custom feeds and keep the same structure across pages. |
| toast | Installing a region could announce a successful copy. | Install one empty region and call window.ghcnToast after the operation succeeds. |
| stat-strip, testimonial-grid, logo-cloud, timeline, faq-section, feature-grid | Examples could appear on a live site. | Supply publication-owned values, names, answers and dates. The preview uses independent demo data. |
| hero, banner-cta, mobile-dock | A signup action could survive restricted membership. | Use primaryPortal="signup" for membership actions. Use primaryHref alone for normal links. |
| pricing-table, tier-comparison | An interval could be missing or the reader could already be a member. | Configure actual public Ghost tiers and check the monthly, annual and account actions. |
| cookie-banner, site-footer | Readers could only decide once. | Add cookiePreferences=true on site-footer with the banner installed. Connect optional integrations to the choice as described below. |

The [generated inventory](../README.md#available-components) names every partial, stylesheet and script. The component pages also show installation paths, accepted options and styling slots. New controls use fallback values for themes with an older token sheet. The starter installs a main landmark and skip link. In an existing layout, place the skip link before navigation. Keep the theme toggle script in the head to apply the stored preference before rendering.

## Integrations

The banner records the choice and emits an event. It does not load or remove third-party tools. Start optional integrations only after acceptance and implement withdrawal for each service.

```js
// Supply the publication's enable and disable functions.
function syncPreferences() {
  if (window.ghcnCookiePreferences?.choice === 'accepted') enableOptionalServices();
  else disableOptionalServices();
}
window.addEventListener('ghcn:consent', syncPreferences);
syncPreferences();
```

Use `data-ghcn-cookie-open` on a custom button or call `window.ghcnCookiePreferences.open()`. If storage is blocked, the selection applies for the current document.

For a switch that saves immediately, provide a saveKey and register your own persistence operation. Reject the promise when the server declines a change. The switch restores its previous value and keeps keyboard focus.

```js
document.addEventListener('ghcn:save', event => {
  const {key, value, waitUntil} = event.detail;
  waitUntil(savePreference(key, value));
});
```

For a custom submit button, use `type="submit" pendingText="Saving…"` and register an async request through `ghcn:pending` with `event.detail.waitUntil(request)`. Prevent native submission in the form handler for async requests. Native Ghost newsletter forms follow Ghost’s loading, success and error states automatically.

## Compatibility and verification

| Surface | Local verification |
| --- | --- |
| Ghost 6.79.0 | Isolated SQLite fixture, CSS and Tailwind, 390 and 1280 px, light, dark, automatic and restricted membership |
| Component gallery | All 83 components, simulated membership and 2,292 static preview combinations |
| CLI | Node 24 on Windows, dependency planning, local history, read-only comparisons, styling, templates and generated assets |

Rebuild with `npm run docs:build` and open `docs/dist/showcase.html` directly. For the full local site, run `npm run docs:dev`. The [journal](examples/journal.hbs), [long read](examples/long-read.hbs) and [membership](examples/membership.hbs) templates use the starter layout. The [editor snippets](examples/ghostcn.code-snippets) work in a theme’s .vscode directory.

Test an actual contact endpoint, your payment and email providers, analytics consent, and any custom Portal configuration on a staging publication. Local previews simulate external actions. Browser automation does not establish screen reader support, usability with a physical device, or compatibility across every Ghost release.


## Optional reader recipes

The [preferences page](examples/preferences.hbs) combines Portal account management with display controls. The [search template](examples/search-results.hbs) filters the current page of stories and offers Ghost Search for the entire publication. Use it on a collection route that supplies posts. Insert the [bookmark partial](examples/bookmark.hbs) before the article in the long-read template to add explicit save, resume and clear actions.

For search and bookmarks, copy [reader-extras.js](examples/reader-extras.js) to `assets/js/reader-extras.js` and include [reader-extras.css](examples/reader-extras.css) in the theme stylesheet. The bookmark stores one block index per article path on that device. Editing an article can change the saved position. The recipes use Ghost translation keys for their new labels. Provide translations in your theme’s locale files.

## Reference screenshots

These Chrome captures use simulated Ghost content. The recipe tests check layout width, lead-story duplication, reading links and the locked membership branch.

| Template | Desktop | Phone |
| --- | --- | --- |
| Journal | [1200 px](examples/previews/journal-1200.png) | [390 px](examples/previews/journal-390.png) |
| Long read | [1200 px](examples/previews/long-read-1200.png) | [390 px](examples/previews/long-read-390.png) |
| Membership | [1200 px](examples/previews/membership-1200.png) | [390 px](examples/previews/membership-390.png) |

# Folio — Editorial, Magazine & Newsletter Ghost Theme

**Folio** is a flagship Ghost 5+/6+ theme built entirely with [Ghostcn](https://ghostcn.geekbits.dev) components. Designed for independent publications, editorial magazines, technical journals, and paid newsletters.

## Highlights

- **3 Homepage Layouts** switchable in Ghost Admin (**Magazine**, **Editorial**, and **Newsletter**)
- **2 Article Layouts** (**Sidebar TOC** with sticky scroll-spy outline or **Classic** single column)
- **6 Custom Ghost Templates** selectable right inside the Ghost Editor:
  - `Series Post` — Multi-part chronological series guide (`series-nav`)
  - `Wide Post` — Visual & photography essay layout with native `image-lightbox`
  - `Membership` — High-converting landing page (`hero`, `stat-strip`, `pricing-table`, `tier-comparison`, `pull-quote`, `faq-section` with `FAQPage` microdata)
  - `Account` — Signed-in member panel (`account-card`) with Portal links & sign-out
  - `Authors` — Contributor directory (`author-list`)
  - `Topics` — Public tag archive directory (`tag-grid`)
- **Reading Comfort & Polish** — Reading progress bar, `A-/A/A+` & `Sans/Serif` reader controls, automatic code-block copy buttons, click-to-zoom Koenig image lightbox, Schema.org breadcrumbs, native Ghost comments framing, and dark/light/system theme toggle
- **Accessibility & Mobile** — WCAG skip link, keyboard `⌘K` / `/` Ghost Sodo Search trigger, thumb-friendly mobile dock, strict CSP-safe scripts, and zero third-party runtime dependencies

## Ghost Admin Settings (`Design & Branding → Theme`)

| Group | Setting | Description |
| --- | --- | --- |
| Site-wide | `color_scheme` | `Auto`, `Light`, or `Dark` |
| Site-wide | `announcement_text` / `announcement_link` | Optional dismissible top banner |
| Site-wide | `show_theme_toggle` | Show light/dark toggle in header |
| Site-wide | `show_mobile_dock` | Show floating bottom navigation on mobile |
| Homepage | `homepage_layout` | `Magazine`, `Editorial`, or `Newsletter` |
| Homepage | `hero_eyebrow` | Short label above the homepage title |
| Homepage | `show_tag_bar` | Horizontal scrolling public topics bar |
| Homepage | `show_homepage_pricing` | Display membership tiers on homepage |
| Post | `post_layout` | `Sidebar TOC` or `Classic` |
| Post | `show_reading_progress` | Pinned reading progress indicator |
| Post | `show_reader_controls` | Font size (`A-/A/A+`) & `Sans/Serif` toolbar |
| Post | `show_sticky_subscribe` | Scroll-triggered subscribe prompt for visitors |

## Local Development & Packaging

```bash
# Build Tailwind + editorial CSS
npm run build

# Run theme diagnostics
npx ghostcn doctor

# Preview installed components locally
npx ghostcn playground

# Package a Ghost-ready upload zip
npx ghostcn pack
```

## Optional Custom Pages (`routes.yaml`)

Upload the included `routes.yaml` in **Ghost Admin → Settings → Labs → Routes**, then create Ghost pages with matching slugs (`/membership/`, `/topics/`, `/authors/`, `/account/`) or assign the custom templates directly from any Ghost page's **Template** dropdown.

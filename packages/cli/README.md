# Ghostcn

Copy Ghost-native Handlebars components and styles into a theme you own. Use Tailwind CSS or vanilla CSS.

**[Documentation](https://ghostcn.geekbits.dev)** · [Component reference](https://ghostcn.geekbits.dev/docs/components) · [Changelog](https://ghostcn.geekbits.dev/changelog)

## Start a new theme

Use `npx ghostcn@latest create my-theme --directories` to include starter templates for Topics, Authors, and Membership. Publish those pages in Ghost and add their URLs to navigation. Existing themes can adopt the page templates separately.

Ghost Admin supplies the default colors and fonts. Secondary accent defaults to Follow primary. Choose a secondary preset for editorial links and labels. Explicit CLI palettes apply to all theme buttons, including signup. For separate membership colors, override `--ghcn-membership-accent` in the theme stylesheet. Ghost controls Portal and comments independently.

```sh
npx ghostcn@latest create my-theme
cd my-theme
npm run dev
```

The dev command watches CSS; it does not start Ghost. Follow the [theme setup guide](https://ghostcn.geekbits.dev/docs/getting-started/create-a-theme) to activate and preview the theme in Ghost.

## Add to an existing theme

From your Ghost theme directory:

```sh
npx ghostcn@latest init
npx ghostcn@latest add newsletter-form --skip-existing
```

Call the installed partial from a Handlebars template:

```handlebars
{{> "components/newsletter-form"}}
```

See the [existing theme guide](https://ghostcn.geekbits.dev/docs/getting-started/existing-theme) for stylesheet setup. Updating the CLI does not rewrite your copied components; [review changes](https://ghostcn.geekbits.dev/docs/guides/updating-components) before replacing them.

[Source code](https://github.com/Geekbits-Org/ghost-ui) · [Report an issue](https://github.com/Geekbits-Org/ghost-ui/issues)

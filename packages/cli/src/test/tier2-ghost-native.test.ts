import { afterEach, describe, test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'fs';
import os from 'os';
import path from 'path';
import zlib from 'zlib';
import { spawnSync } from 'child_process';
import { getComponent, getRegistryIndex } from '../utils/registry';
import { renderPreviewTemplate } from '../utils/preview-renderer';
import { scaffoldTheme, REQUIRED_STARTER_COMPONENTS } from '../utils/theme-scaffold';
import { buildGhostcnConfig, initializeThemeProject } from '../utils/theme-project';
import { installComponent } from '../utils/component-installer';
import { themeToolPath } from '../utils/theme-tooling';

describe('Tier 2 Ghost-native capabilities', () => {
  const roots: string[] = [];
  afterEach(() => {
    for (const root of roots.splice(0)) fs.rmSync(root, { recursive: true, force: true });
  });

  test('koenig-cards component is registered, renders variants/widths, and styles all core Koenig cards with tokens', async () => {
    const index = await getRegistryIndex();
    assert.equal(index.length, 84);
    const manifest = await getComponent('koenig-cards');
    assert.ok(manifest, 'koenig-cards manifest should exist');
    const partial = manifest.files.find(f => f.type === 'partial')!.content;
    const css = manifest.files.find(f => f.type === 'style')!.content;

    const rendered = renderPreviewTemplate(
      { 'components/koenig-cards': partial },
      '{{> "components/koenig-cards" variant="editorial" width="narrow"}}'
    );
    assert.match(rendered, /class="ghcn-koenig"/);
    assert.match(rendered, /data-variant="editorial"/);
    assert.match(rendered, /data-width="narrow"/);
    assert.match(rendered, /kg-bookmark-card/);
    assert.match(rendered, /kg-callout-card/);

    for (const selector of [
      '.kg-bookmark-card',
      '.kg-callout-card',
      '.kg-toggle-card',
      '.kg-gallery-image',
      '.kg-button-card',
      '.kg-file-card-container',
      '.kg-audio-card',
      '.kg-product-card-container',
      '.kg-signup-card',
      '.kg-blockquote-alt'
    ]) {
      assert.ok(css.includes(selector), `koenig-cards.css should style ${selector}`);
    }
    assert.ok(css.includes('var(--card') && css.includes('var(--primary)'), 'koenig-cards.css should use semantic tokens');
  });

  test('Ghost {{t}} i18n translates partials in previews and scaffolds locales/en.json', async () => {
    const newsletter = await getComponent('newsletter-form');
    const footer = await getComponent('site-footer');
    assert.ok(newsletter && footer);
    const newsletterHtml = renderPreviewTemplate(
      { 'components/newsletter-form': newsletter.files.find(f => f.type === 'partial')!.content },
      '{{> "components/newsletter-form"}}',
      {
        locales: {
          'Sending…': 'Envoi en cours…',
          'Change email': 'Changer d’e-mail',
          'Check your inbox to confirm your subscription.': 'Vérifiez votre boîte de réception.'
        }
      }
    );
    assert.match(newsletterHtml, /Envoi en cours…/);
    assert.match(newsletterHtml, /Changer d’e-mail/);
    assert.match(newsletterHtml, /Vérifiez votre boîte de réception\./);

    const footerHtml = renderPreviewTemplate(
      { 'components/site-footer': footer.files.find(f => f.type === 'partial')!.content },
      '{{> "components/site-footer" cookiePreferences=true copyright="© 2026 Press"}}',
      { locales: { 'Cookie preferences': 'Préférences de cookies' } }
    );
    assert.match(footerHtml, /Préférences de cookies/);
    assert.match(footerHtml, /© 2026 Press/);

    const parent = fs.mkdtempSync(path.join(os.tmpdir(), 'ghostcn-i18n-'));
    roots.push(parent);
    const { themeRoot } = scaffoldTheme({
      parentDirectory: parent,
      themeName: 'i18n-theme',
      style: 'css',
      colorScheme: 'Auto',
      packageManager: 'npm'
    });
    const localePath = path.join(themeRoot, 'locales/en.json');
    assert.ok(fs.existsSync(localePath), 'locales/en.json should be scaffolded');
    const locale = JSON.parse(fs.readFileSync(localePath, 'utf8'));
    assert.equal(locale['Cookie preferences'], 'Cookie preferences');
    assert.equal(locale['Sending…'], 'Sending…');
  });

  test('scaffolded themes wire Ghost Admin config.custom settings into templates and CSS', () => {
    const parent = fs.mkdtempSync(path.join(os.tmpdir(), 'ghostcn-custom-'));
    roots.push(parent);
    const { themeRoot } = scaffoldTheme({
      parentDirectory: parent,
      themeName: 'custom-settings-theme',
      style: 'css',
      colorScheme: 'Auto',
      packageManager: 'npm',
      includeAuthorCard: true
    });
    const pkg = JSON.parse(fs.readFileSync(path.join(themeRoot, 'package.json'), 'utf8'));
    assert.ok(pkg.config.custom.color_scheme);
    assert.equal(pkg.config.custom.typography.default, 'Ghost fonts');
    assert.equal(pkg.config.custom.secondary_accent.default, 'Follow primary');
    assert.deepEqual(pkg.config.custom.typography.options, ['Modern sans', 'Editorial serif', 'Classic mono', 'Ghost fonts']);
    assert.deepEqual(pkg.config.custom.content_width.options, ['Standard', 'Focused', 'Wide']);
    assert.equal(pkg.config.custom.show_publication_cover.group, 'homepage');
    assert.equal(pkg.config.custom.show_post_author.group, 'post');
    assert.equal(pkg.config.custom.footer_copyright.type, 'text');

    const layout = fs.readFileSync(path.join(themeRoot, 'default.hbs'), 'utf8');
    const indexHbs = fs.readFileSync(path.join(themeRoot, 'index.hbs'), 'utf8');
    const postHbs = fs.readFileSync(path.join(themeRoot, 'post.hbs'), 'utf8');
    const css = fs.readFileSync(path.join(themeRoot, 'assets/css/source.css'), 'utf8');
    assert.ok(layout.includes('@custom.typography') && layout.includes('@custom.content_width'));
    assert.ok(indexHbs.includes('@custom.show_publication_cover'));
    assert.ok(postHbs.includes('@custom.show_post_author'));
    for (const preset of ['sans', 'serif', 'mono']) {
      assert.ok(layout.includes('data-ghcn-font="' + preset + '"'));
      assert.ok(css.includes('--gh-font-heading: var(--ghcn-font-' + preset + ')'));
      assert.ok(css.includes('--gh-font-body: var(--ghcn-font-' + preset + ')'));
    }
    assert.ok(css.includes('data-ghcn-font="serif"') && css.includes('data-ghcn-width="wide"'));
  });

  test('bundle and unbundle collapse CSS/JS assets, pass doctor, keep theme-toggle early, and produce a lean ZIP', async () => {
    const parent = fs.mkdtempSync(path.join(os.tmpdir(), 'ghostcn-bundle-'));
    roots.push(parent);
    const { themeRoot } = scaffoldTheme({
      parentDirectory: parent,
      themeName: 'bundle-theme',
      style: 'tailwind',
      colorScheme: 'Auto',
      packageManager: 'npm'
    });
    const config = buildGhostcnConfig({ style: 'tailwind', baseColor: 'doks', accentColor: 'doks', radius: '0.5rem' });
    initializeThemeProject({ themeRoot, config });
    for (const name of [...REQUIRED_STARTER_COMPONENTS, 'theme-toggle', 'tabs', 'koenig-cards', 'input', 'select', 'textarea']) {
      await installComponent({ themeRoot, config, componentName: name });
    }

    const run = (action: string) => spawnSync(process.execPath, [themeToolPath(), action, themeRoot], { encoding: 'utf8' });

    const bundled = run('bundle');
    assert.equal(bundled.status, 0, bundled.stderr);
    assert.ok(fs.existsSync(path.join(themeRoot, 'assets/built/ghostcn.bundle.css')));
    assert.ok(fs.existsSync(path.join(themeRoot, 'assets/built/ghostcn.bundle.js')));

    const browserJs = fs.readFileSync(path.join(themeRoot, 'assets/built/ghostcn.bundle.js'), 'utf8');
    const shared = fs.readFileSync(path.join(themeRoot, 'assets/js/components/input.js'), 'utf8').trim();
    assert.equal(browserJs.split(shared).length - 1, 1, 'input, select and textarea share one initializer');
    const bundledLayout = fs.readFileSync(path.join(themeRoot, 'default.hbs'), 'utf8');
    assert.ok(bundledLayout.includes('{{asset "built/ghostcn.bundle.css"}}'));
    assert.ok(bundledLayout.includes('{{asset "built/ghostcn.bundle.js"}}'));
    assert.ok(bundledLayout.includes('{{asset "js/components/theme-toggle.js"}}'), 'theme-toggle.js must stay early in <head>');
    assert.ok(!bundledLayout.includes('{{asset "css/components/site-header.css"}}'));
    assert.ok(!bundledLayout.includes('{{asset "js/components/tabs.js"}}'));

    const bundledCss = fs.readFileSync(path.join(themeRoot, 'assets/built/ghostcn.bundle.css'), 'utf8');
    assert.equal((bundledCss.match(/@layer theme, base, components, utilities;/g) || []).length, 1, 'hoists single Tailwind layer order');

    assert.equal(run('doctor').status, 0, 'doctor should pass when bundled');
    const packed = run('pack');
    assert.equal(packed.status, 0, packed.stderr);

    const zip = fs.readFileSync(path.join(themeRoot, 'dist/bundle-theme-1.0.0.zip'));
    const entryNames: string[] = [];
    let offset = 0;
    while (zip.readUInt32LE(offset) === 0x04034b50) {
      const size = zip.readUInt32LE(offset + 18);
      const length = zip.readUInt16LE(offset + 26);
      const extra = zip.readUInt16LE(offset + 28);
      entryNames.push(zip.subarray(offset + 30, offset + 30 + length).toString());
      offset = offset + 30 + length + extra + size;
    }
    assert.ok(entryNames.includes('assets/built/ghostcn.bundle.css'));
    assert.ok(entryNames.includes('assets/built/ghostcn.bundle.js'));
    assert.ok(entryNames.includes('assets/js/components/theme-toggle.js'));
    assert.ok(entryNames.includes('locales/en.json'));
    assert.ok(!entryNames.includes('assets/css/components/site-header.css'), 'unlinked component CSS omitted from bundled ZIP');
    assert.ok(!entryNames.includes('assets/js/components/tabs.js'), 'unlinked component JS omitted from bundled ZIP');

    const unbundled = run('unbundle');
    assert.equal(unbundled.status, 0, unbundled.stderr);
    assert.ok(!fs.existsSync(path.join(themeRoot, 'assets/built/ghostcn.bundle.css')));
    assert.ok(!fs.existsSync(path.join(themeRoot, 'assets/built/ghostcn.bundle.js')));
    const restoredLayout = fs.readFileSync(path.join(themeRoot, 'default.hbs'), 'utf8');
    assert.ok(restoredLayout.includes('{{asset "css/components/site-header.css"}}'));
    assert.ok(restoredLayout.includes('{{asset "js/components/tabs.js"}}'));
    assert.equal(run('doctor').status, 0, 'doctor should pass after unbundling');
  });
});

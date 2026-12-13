import { describe, test, afterEach } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'fs';
import os from 'os';
import path from 'path';
import { getComponent, getRegistryIndex } from '../utils/registry';
import { renderPreviewTemplate, previewInvocation } from '../utils/preview-renderer';
import { scaffoldTheme } from '../utils/theme-scaffold';
import { buildGhostcnConfig, initializeThemeProject } from '../utils/theme-project';
import { installComponent } from '../utils/component-installer';

const NEW_14 = [
  'load-more', 'category-section', 'post-carousel', 'recommendations', 'issue-archive',
  'feature-grid', 'testimonial-grid', 'banner-cta', 'contact-form', 'logo-cloud',
  'drawer', 'cookie-banner', 'copy-field', 'toast'
];

const JS_COMPONENTS = ['load-more', 'post-carousel', 'drawer', 'cookie-banner', 'copy-field', 'toast'];

const roots: string[] = [];
afterEach(() => { for (const root of roots.splice(0)) fs.rmSync(root, { recursive: true, force: true }); });

async function renderComponent(
  name: string,
  params: Record<string, unknown> = {},
  state?: string,
  extraContext: Record<string, unknown> = {}
) {
  const manifest = (await getComponent(name))!;
  assert.ok(manifest, `manifest exists for ${name}`);
  const partial = manifest.files.find(file => file.type === 'partial')!.content;
  return renderPreviewTemplate(
    { [`components/${name}`]: partial },
    previewInvocation(`components/${name}`, params),
    { state, context: { ...params, ...extraContext, posts: undefined } }
  );
}

describe('14 new Ghostcn components (83 total)', () => {
  test('registry index contains 83 components and all 14 batch-4 entries', async () => {
    const index = await getRegistryIndex();
    assert.ok(index.length >= 83, `expected at least 83 components, got ${index.length}`);
    const names = new Set(index.map(item => item.name));
    for (const name of NEW_14) assert.ok(names.has(name), `missing ${name}`);
  });

  test('new component scripts are strictly CSP-safe (no inline style mutation)', async () => {
    for (const name of JS_COMPONENTS) {
      const manifest = (await getComponent(name))!;
      const jsFile = manifest.files.find(file => file.type === 'js');
      assert.ok(jsFile, `${name} should ship a js file`);
      assert.ok(!/\.style\./.test(jsFile.content), `${name} script must not mutate element.style`);
      assert.ok(!/setAttribute\(\s*['"]style['"]/.test(jsFile.content), `${name} script must not set style attribute`);
    }
  });

  test('publishing components render native Ghost helpers and editorial layouts', async () => {
    const loadMore = await renderComponent(
      'load-more',
      { variant: 'primary', label: 'Load more essays' },
      'visitor',
      { pagination: { page: 1, pages: 3, next: 2 } }
    );
    assert.ok(loadMore.includes('data-variant="primary"') && loadMore.includes('data-ghcn-load-more') && loadMore.includes('Load more essays'));

    const loadMoreHidden = await renderComponent(
      'load-more',
      {},
      'visitor',
      { pagination: { page: 3, pages: 3, next: null } }
    );
    assert.equal(loadMoreHidden.trim(), '');

    const category = await renderPreviewTemplate(
      { 'components/category-section': (await getComponent('category-section'))!.files[0].content },
      '{{> "components/category-section" tag="publishing" variant="list" heading="Publishing"}}'
    );
    assert.ok(category.includes('data-variant="list"') && category.includes('Publishing') && category.includes('ghcn-cat-section__card'));

    const carousel = await renderPreviewTemplate(
      { 'components/post-carousel': (await getComponent('post-carousel'))!.files[0].content },
      '{{> "components/post-carousel" variant="overlay" heading="Editors Picks"}}'
    );
    assert.ok(carousel.includes('data-variant="overlay"') && carousel.includes('data-ghcn-carousel') && carousel.includes('Editors Picks'));

    const recs = await renderPreviewTemplate(
      { 'components/recommendations': (await getComponent('recommendations'))!.files[0].content },
      '{{> "components/recommendations" variant="minimal" heading="Reading list"}}'
    );
    assert.ok(recs.includes('data-variant="minimal"') && recs.includes('Reading list') && recs.includes('class="recommendations"'));

    const archive = await renderPreviewTemplate(
      { 'components/issue-archive': (await getComponent('issue-archive'))!.files[0].content },
      '{{> "components/issue-archive" variant="compact" heading="Back issues"}}'
    );
    assert.ok(archive.includes('data-variant="compact"') && archive.includes('Back issues') && archive.includes('ghcn-issue-archive__item'));
  });

  test('commercial landing and conversion components render variants and Ghost attributes', async () => {
    const features = await renderComponent('feature-grid', { variant: 'bordered', heading: 'Built for writers' });
    assert.ok(features.includes('data-variant="bordered"') && features.includes('Built for writers'));

    const testimonials = await renderComponent('testimonial-grid', { variant: 'minimal', heading: 'Praise' });
    assert.ok(testimonials.includes('data-variant="minimal"') && testimonials.includes('Praise'));

    const banner = await renderComponent('banner-cta', { variant: 'accent', primaryPortal: 'signup', heading: 'Join today' });
    assert.ok(banner.includes('data-variant="accent"') && banner.includes('data-portal="signup"') && banner.includes('Join today'));

    const contact = await renderComponent('contact-form', { variant: 'split', action: 'https://formspree.io/f/demo', heading: 'Say hello' });
    assert.ok(contact.includes('data-variant="split"') && contact.includes('https://formspree.io/f/demo') && contact.includes('Say hello'));

    const logos = await renderComponent('logo-cloud', { variant: 'cards', heading: 'Featured in' });
    assert.ok(logos.includes('data-variant="cards"') && logos.includes('Featured in'));
  });

  test('primitives and site polish components render variants and interactive hooks', async () => {
    const drawer = await renderComponent('drawer', { side: 'left', triggerText: 'Browse menu', heading: 'Menu' });
    assert.ok(drawer.includes('data-side="left"') && drawer.includes('data-ghcn-drawer') && drawer.includes('Browse menu'));

    const cookie = await renderComponent('cookie-banner', { variant: 'bar', alwaysVisible: true, text: 'Privacy notice' });
    assert.ok(cookie.includes('data-variant="bar"') && cookie.includes('data-ghcn-cookie') && cookie.includes('Privacy notice'));

    const copy = await renderComponent('copy-field', { variant: 'filled', label: 'RSS Feed', value: 'https://example.com/rss/' });
    assert.ok(copy.includes('data-variant="filled"') && copy.includes('data-ghcn-copy-field') && copy.includes('https://example.com/rss/'));

    const toast = await renderComponent('toast', { variant: 'success', inline: true, message: 'Saved' });
    assert.ok(toast.includes('data-variant="success"') && toast.includes('data-ghcn-toast-region') && toast.includes('Saved'));
  });

  test('installing all 6 JS-powered batch-4 components wires scripts into default.hbs', async () => {
    const parent = fs.mkdtempSync(path.join(os.tmpdir(), 'ghostcn-batch4-'));
    roots.push(parent);
    const { themeRoot } = scaffoldTheme({ parentDirectory: parent, themeName: 'batch4-theme', style: 'css', colorScheme: 'Auto', packageManager: 'npm' });
    const config = buildGhostcnConfig({ style: 'css', baseColor: 'zinc', accentColor: 'ghost', radius: '0.5rem' });
    initializeThemeProject({ themeRoot, config });

    for (const name of JS_COMPONENTS) {
      const result = await installComponent({ themeRoot, config, componentName: name });
      assert.ok(result.installed.some(file => file.endsWith(`${name}.js`)), `installed ${name}.js`);
    }

    const layout = fs.readFileSync(path.join(themeRoot, 'default.hbs'), 'utf8');
    for (const name of JS_COMPONENTS) {
      assert.ok(layout.includes(`js/components/${name}.js`), `default.hbs loads ${name}.js`);
    }
  });
});

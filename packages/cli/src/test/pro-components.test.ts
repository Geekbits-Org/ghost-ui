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

const NEW_18 = [
  'tag-bar', 'series-nav', 'magazine-grid', 'comments-section', 'reader-controls', 'pull-quote',
  'account-card', 'sticky-subscribe', 'faq-section', 'stat-strip',
  'switch', 'radio-group', 'tooltip', 'timeline', 'skeleton', 'error-card', 'skip-link', 'mobile-dock'
];

const JS_COMPONENTS = ['reader-controls', 'sticky-subscribe'];

const roots: string[] = [];
afterEach(() => { for (const root of roots.splice(0)) fs.rmSync(root, { recursive: true, force: true }); });

async function renderComponent(name: string, params: Record<string, unknown> = {}, state?: string) {
  const manifest = (await getComponent(name))!;
  assert.ok(manifest, `manifest exists for ${name}`);
  const partial = manifest.files.find(file => file.type === 'partial')!.content;
  return renderPreviewTemplate(
    { [`components/${name}`]: partial },
    previewInvocation(`components/${name}`, params),
    { state, context: { ...params, posts: undefined } }
  );
}

describe('18 pro Ghostcn components (69 total)', () => {
  test('registry index contains at least 69 components and all 18 batch-3 entries', async () => {
    const index = await getRegistryIndex();
    assert.ok(index.length >= 69);
    const names = new Set(index.map(item => item.name));
    for (const name of NEW_18) assert.ok(names.has(name), `missing ${name}`);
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

  test('publishing components render native Ghost helpers and highlight current series item', async () => {
    const tagBar = await renderPreviewTemplate(
      { 'components/tag-bar': (await getComponent('tag-bar'))!.files[0].content },
      '{{> "components/tag-bar" variant="underline" showCounts=true}}'
    );
    assert.ok(tagBar.includes('data-variant="underline"') && tagBar.includes('Publishing') && tagBar.includes('14'));

    const seriesNav = await renderPreviewTemplate(
      { 'components/series-nav': (await getComponent('series-nav'))!.files[0].content },
      '{{#post}}{{> "components/series-nav" variant="outline" heading="Guide" usePrimaryTag=true}}{{/post}}'
    );
    assert.ok(seriesNav.includes('data-variant="outline"') && seriesNav.includes('aria-current="page"') && seriesNav.includes('Reading'));

    const magazine = await renderPreviewTemplate(
      { 'components/magazine-grid': (await getComponent('magazine-grid'))!.files[0].content },
      '{{> "components/magazine-grid" variant="reversed" heading="Dispatch"}}'
    );
    assert.ok(magazine.includes('data-variant="reversed"') && magazine.includes('ghcn-magazine__item--lead') && magazine.includes('ghcn-magazine__item--side'));

    const comments = await renderPreviewTemplate(
      { 'components/comments-section': (await getComponent('comments-section'))!.files[0].content },
      '{{#post}}{{> "components/comments-section" variant="muted"}}{{/post}}'
    );
    assert.ok(comments.includes('data-variant="muted"') && comments.includes('4 comments'));

    const reader = await renderComponent('reader-controls', { variant: 'outline' });
    assert.ok(reader.includes('data-variant="outline"') && reader.includes('data-reader-font="serif"'));

    const quote = await renderComponent('pull-quote', { variant: 'card', size: 'lg', quote: 'Hello', attribution: 'Sam' });
    assert.ok(quote.includes('data-variant="card"') && quote.includes('data-size="lg"') && quote.includes('Sam'));
  });

  test('membership and conversion components adapt to Ghost member states', async () => {
    const acctVisitor = await renderComponent('account-card', {}, 'visitor');
    assert.ok(acctVisitor.includes('data-portal="signin"') && !acctVisitor.includes('data-members-signout'));

    const acctFree = await renderComponent('account-card', {}, 'free');
    assert.ok(acctFree.includes('Free member') && acctFree.includes('Upgrade membership') && acctFree.includes('data-members-signout'));

    const acctPaid = await renderComponent('account-card', {}, 'paid');
    assert.ok(acctPaid.includes('Paid member') && acctPaid.includes('Manage plan'));

    const stickyVisitor = await renderComponent('sticky-subscribe', { variant: 'bar', alwaysVisible: true }, 'visitor');
    assert.ok(stickyVisitor.includes('data-variant="bar"') && stickyVisitor.includes('data-members-form="subscribe"'));
    const stickyMember = await renderComponent('sticky-subscribe', {}, 'free');
    assert.equal(stickyMember.trim(), '');

    const faq = await renderComponent('faq-section', { variant: 'split', heading: 'FAQ' });
    assert.ok(faq.includes('data-variant="split"') && faq.includes('https://schema.org/FAQPage'));

    const stats = await renderComponent('stat-strip', { variant: 'cards', stat4Value: '4.9/5', stat4Label: 'Rating' });
    assert.ok(stats.includes('data-variant="cards"') && stats.includes('4.9/5'));
  });

  test('primitives and layout utilities render variants and native Ghost attributes', async () => {
    const sw = await renderComponent('switch', { variant: 'card', size: 'lg', checked: true });
    assert.ok(sw.includes('role="switch"') && sw.includes('data-variant="card"') && sw.includes('checked'));

    const radio = await renderComponent('radio-group', { name: 'cadence', variant: 'card', option3: 'Monthly' });
    assert.ok(radio.includes('type="radio"') && radio.includes('data-variant="card"') && radio.includes('Monthly'));

    const tip = await renderComponent('tooltip', { placement: 'bottom', variant: 'light', content: 'Hint' });
    assert.ok(tip.includes('data-placement="bottom"') && tip.includes('role="tooltip"') && tip.includes('Hint'));

    const tl = await renderComponent('timeline', { variant: 'card', item4Title: 'Future' });
    assert.ok(tl.includes('data-variant="card"') && tl.includes('Future'));

    const sk = await renderComponent('skeleton', { variant: 'post' });
    assert.ok(sk.includes('aria-busy="true"') && sk.includes('data-variant="post"'));

    const err = await renderComponent('error-card', { variant: 'bordered', statusCode: '500', heading: 'Server error' });
    assert.ok(err.includes('data-variant="bordered"') && err.includes('500') && err.includes('data-ghost-search'));

    const skip = await renderComponent('skip-link', { variant: 'pill', alwaysVisible: true });
    assert.ok(skip.includes('data-variant="pill"') && skip.includes('href="#main-content"'));

    const dockVisitor = await renderComponent('mobile-dock', { variant: 'floating', alwaysVisible: true }, 'visitor');
    assert.ok(dockVisitor.includes('data-variant="floating"') && dockVisitor.includes('data-ghost-search') && dockVisitor.includes('data-portal="signup"'));
    const dockMember = await renderComponent('mobile-dock', { alwaysVisible: true }, 'free');
    assert.ok(dockMember.includes('data-portal="account"'));
  });

  test('installing reader-controls and sticky-subscribe wires both scripts into default.hbs', async () => {
    const parent = fs.mkdtempSync(path.join(os.tmpdir(), 'ghostcn-pro-18-'));
    roots.push(parent);
    const { themeRoot } = scaffoldTheme({ parentDirectory: parent, themeName: 'pro-theme', style: 'css', colorScheme: 'Auto', packageManager: 'npm' });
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

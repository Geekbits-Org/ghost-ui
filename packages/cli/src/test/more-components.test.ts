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

const NEW_20 = [
  'callout', 'tabs', 'dialog', 'dropdown', 'separator', 'empty-state', 'textarea', 'select', 'checkbox',
  'hero', 'post-list', 'author-stack', 'code-copy', 'image-lightbox', 'back-to-top', 'reading-meta',
  'subscribe-bar', 'search-trigger', 'tier-comparison', 'social-links'
];

const JS_COMPONENTS = ['tabs', 'dialog', 'dropdown', 'code-copy', 'image-lightbox', 'back-to-top', 'search-trigger'];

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

describe('20 new Ghostcn components', () => {
  test('registry index contains at least 51 components and all 20 batch-2 entries', async () => {
    const index = await getRegistryIndex();
    assert.ok(index.length >= 51);
    const names = new Set(index.map(item => item.name));
    for (const name of NEW_20) assert.ok(names.has(name), `missing ${name}`);
  });

  test('new component scripts never mutate inline element styles (CSP-safe)', async () => {
    for (const name of JS_COMPONENTS) {
      const manifest = (await getComponent(name))!;
      const jsFile = manifest.files.find(file => file.type === 'js');
      assert.ok(jsFile, `${name} should ship a js file`);
      assert.ok(!/\.style\./.test(jsFile.content), `${name} script must not mutate element.style`);
      assert.ok(!/setAttribute\(\s*['"]style['"]/.test(jsFile.content), `${name} script must not set style attribute`);
    }
  });

  test('UI primitives render variants, sizes, and reject unsafe variant values', async () => {
    const calloutWarn = await renderComponent('callout', { variant: 'warning', heading: 'Heads up', body: 'Check tokens.' });
    assert.ok(calloutWarn.includes('data-variant="warning"') && calloutWarn.includes('Heads up'));
    const calloutUnsafe = await renderComponent('callout', { variant: 'evil" onclick="x' });
    assert.ok(calloutUnsafe.includes('data-variant="note"') && !calloutUnsafe.includes('onclick='));

    const tabsPills = await renderComponent('tabs', { variant: 'pills', tab1Label: 'First', tab1Body: 'One', tab2Label: 'Second', tab2Body: 'Two' });
    assert.ok(tabsPills.includes('data-variant="pills"') && tabsPills.includes('role="tablist"') && tabsPills.includes('role="tabpanel"'));

    const dialogSheet = await renderComponent('dialog', { variant: 'sheet', triggerText: 'Open', heading: 'Title', body: 'Details' });
    assert.ok(dialogSheet.includes('data-variant="sheet"') && dialogSheet.includes('<dialog'));

    const dropdownEnd = await renderComponent('dropdown', { variant: 'outline', align: 'end', label: 'Menu', item1Label: 'Home', item1Href: '/' });
    assert.ok(dropdownEnd.includes('data-variant="outline"') && dropdownEnd.includes('data-align="end"') && dropdownEnd.includes('<summary') && !dropdownEnd.includes('role="menu"'));

    const sepOrnament = await renderComponent('separator', { variant: 'ornament' });
    assert.ok(sepOrnament.includes('<hr') && sepOrnament.includes('data-variant="ornament"'));
    const sepLabeled = await renderComponent('separator', { label: 'More' });
    assert.ok(sepLabeled.includes('role="separator"') && sepLabeled.includes('More'));

    const emptyDashed = await renderComponent('empty-state', { variant: 'dashed', heading: 'Nothing yet', actionText: 'Go home', actionHref: '/' });
    assert.ok(emptyDashed.includes('data-variant="dashed"') && emptyDashed.includes('Go home'));

    const textareaFilled = await renderComponent('textarea', { variant: 'filled', size: 'lg', label: 'Notes', invalid: true });
    assert.ok(textareaFilled.includes('data-variant="filled"') && textareaFilled.includes('data-size="lg"') && textareaFilled.includes('aria-invalid="true"'));

    const selectFilled = await renderComponent('select', { variant: 'filled', size: 'sm', label: 'Category', option1: 'Design', option2: 'Code' });
    assert.ok(selectFilled.includes('data-variant="filled"') && selectFilled.includes('<option') && selectFilled.includes('Design'));

    const checkboxCard = await renderComponent('checkbox', { variant: 'card', label: 'Weekly digest', checked: true });
    assert.ok(checkboxCard.includes('data-variant="card"') && checkboxCard.includes('checked'));
  });

  test('editorial components render Ghost post context and native helpers', async () => {
    const heroSplit = await renderPreviewTemplate(
      { 'components/hero': (await getComponent('hero'))!.files[0].content },
      '{{> "components/hero" variant="split" showSubscribe=true primaryText="Join" coverImage="/hero.jpg"}}'
    );
    assert.ok(heroSplit.includes('data-variant="split"') && heroSplit.includes('data-members-form="subscribe"') && heroSplit.includes('/hero.jpg'));

    const postList = await renderPreviewTemplate(
      { 'components/post-list': (await getComponent('post-list'))!.files[0].content },
      '{{> "components/post-list" variant="bordered" showImage=true heading="Archive"}}'
    );
    assert.ok(postList.includes('data-variant="bordered"') && postList.includes('A home for independent ideas'));

    const authorStack = await renderPreviewTemplate(
      { 'components/author-stack': (await getComponent('author-stack'))!.files[0].content },
      '{{> "components/author-stack" variant="compact" size="lg"}}'
    );
    assert.ok(authorStack.includes('Alex Reader') && authorStack.includes('Jordan Lee'));

    const readingMeta = await renderPreviewTemplate(
      { 'components/reading-meta': (await getComponent('reading-meta'))!.files[0].content },
      '{{> "components/reading-meta" variant="pill"}}'
    );
    assert.ok(readingMeta.includes('data-variant="pill"') && readingMeta.includes('4 min read') && readingMeta.includes('4 comments'));
  });

  test('membership and layout components respect Ghost member states and native attributes', async () => {
    const subscribeVisitor = await renderComponent('subscribe-bar', { variant: 'filled', size: 'lg' }, 'visitor');
    assert.ok(subscribeVisitor.includes('data-members-form="subscribe"') && subscribeVisitor.includes('data-variant="filled"'));
    const subscribeMember = await renderComponent('subscribe-bar', {}, 'free');
    assert.equal(subscribeMember.trim(), '');

    const search = await renderComponent('search-trigger', { variant: 'default', label: 'Search', shortcut: '⌘K' });
    assert.ok(search.includes('data-ghost-search') && search.includes('⌘K'));

    const compare = await renderComponent('tier-comparison', { variant: 'striped', heading: 'Plans' }, 'visitor');
    assert.ok(compare.includes('data-variant="striped"') && compare.includes('data-portal="signup/free"') && compare.includes('$5.00'));
    const compareDisabled = await renderComponent('tier-comparison', {}, 'disabled');
    assert.equal(compareDisabled.trim(), '');

    const socials = await renderComponent('social-links', { variant: 'pill', github: 'https://github.com/ghostcn' });
    assert.ok(socials.includes('data-variant="pill"') && socials.includes('https://github.com/ghostcn') && socials.includes('href="/rss/"'));
    assert.ok(!socials.includes('href="//rss/"'));
  });

  test('installing all JS-powered new components wires scripts cleanly into default.hbs', async () => {
    const parent = fs.mkdtempSync(path.join(os.tmpdir(), 'ghostcn-more-20-'));
    roots.push(parent);
    const { themeRoot } = scaffoldTheme({ parentDirectory: parent, themeName: 'more-theme', style: 'css', colorScheme: 'Auto', packageManager: 'npm' });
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

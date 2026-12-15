import { test } from 'node:test';
import assert from 'node:assert/strict';
import { getRegistryIndex, componentPartials, getComponent } from '../utils/registry';
import { demoPosts, renderPreviewTemplate } from '../utils/preview-renderer';

async function parts(...names: string[]) {
  const partials: Record<string, string> = {};
  for (const name of names) {
    const manifest = await getComponent(name);
    assert.ok(manifest, name);
    Object.assign(partials, componentPartials(manifest));
  }
  return partials;
}

test('no registry rule silently overrides a title size, even in editor cards', async () => {
  const index = await getRegistryIndex();
  assert.ok(index.length >= 84);
  for (const { name } of index) {
    const manifest = await getComponent(name);
    const css = manifest!.files.find(f => f.type === 'style')!.content;
    for (const [body] of css.matchAll(/\{[^{}]*\}/g)) {
      if (!/font-size:\s*var\(--ghcn-title-/.test(body)) continue;
      assert.equal(body.match(/\bfont-size\s*:/g)?.length, 1, name + ' ' + body);
    }
  }
});

test('a single lead can be followed by a sliced grid without repeating stories', async () => {
  const p = await parts('post-card', 'post-grid');
  const html = renderPreviewTemplate(p,
    '{{#foreach posts limit="1"}}{{> "components/post-card" lead=true}}{{/foreach}}' +
    '{{> "components/post-grid" startAt=2 postLimit=1}}');
  assert.equal((html.match(/<article\b/g) || []).length, 2);
  assert.equal((html.match(/<h1\b/g) || []).length, 1);
  assert.equal((html.match(/fetchpriority="high"/g) || []).length, 1);
  assert.ok(html.includes(demoPosts[0].title) && html.includes(demoPosts[1].title));
  assert.ok(!html.includes(demoPosts[2].title));
});

test('supplied collections bypass fallback queries even for empty arrays and embedded tag buttons do not inherit IDs', async () => {
  const p = await parts('tag-grid', 'card', 'button', 'post-carousel', 'author-list', 'author-card');
  const empty = renderPreviewTemplate(p, '{{> "components/tag-grid" useProvided=true emptyText="No topics yet"}}' +
    '{{> "components/author-list" useProvided=true emptyText="No contributors"}}' +
    '{{> "components/post-carousel" useProvided=true}}', { context: { tags: [], authors: [], posts: [] } });
  assert.match(empty, /No topics yet/);
  assert.match(empty, /No contributors/);
  assert.doesNotMatch(empty, /ghcn-carousel__card/);
  const topic = renderPreviewTemplate(p, '{{> "components/tag-grid" useProvided=true}}',
    { context: { tags: [{ id:'topic-record', name:'Book Arts', url:'/book-arts/' }] } });
  assert.match(topic, /Book Arts/);
  assert.doesNotMatch(topic, /id="topic-record"/);
});

test('post header prints a single caption with optional credit, supports custom bylines and page mode', async () => {
  const p = await parts('post-header');
  for (const [caption, credit, count] of [['A river', 'Mar', 1], ['A river','',1], ['', 'Mar', 1], ['', '', 0]] as const) {
    const html = renderPreviewTemplate(p, '{{> "components/post-header" hideMeta=true naturalImage=true}}',
      { context: { feature_image:'/river.jpg', feature_image_caption: caption, credit, title:'River' } });
    assert.equal((html.match(/<figcaption>/g) || []).length, count);
    assert.doesNotMatch(html, /ghcn-post-header__meta/);
    assert.match(html, /data-natural/);
  }
  const byline = renderPreviewTemplate(p, '{{#> "components/post-header"}}Custom byline{{/components/post-header}}');
  assert.match(byline, /Custom byline/);
  assert.doesNotMatch(byline, /ghcn-post-header__meta/);
});

test('two header action locations receive their own mobile context and allow translations', async () => {
  const p = await parts('site-header');
  const html = renderPreviewTemplate(p,
    '{{#> "components/site-header"}}{{#if mobile}}Small action{{else}}Large action{{/if}}{{/components/site-header}}',
    { locales: { Menu: 'Menü' } });
  assert.match(html, /Small action/);
  assert.match(html, /Large action/);
  assert.match(html, /Menü/);
});

test('short and paginated feeds never repeat the lead', async () => {
  const p = await parts('post-card', 'post-grid');
  for (const count of [0, 1, 2, 5, 6, 7, 12]) {
    const posts = Array.from({length: count}, (_, i) => ({...demoPosts[0], title: 'Story-' + i + '-', url: '/story-' + i + '/'}));
    const html = renderPreviewTemplate(p,
      '{{#foreach posts limit="1"}}{{> "components/post-card" lead=true}}{{/foreach}}' +
      '{{#if posts.[1]}}{{> "components/post-grid" startAt=2}}{{/if}}', {context:{posts}});
    assert.equal((html.match(/<article\b/g) || []).length, count);
    assert.equal((html.match(/<h1\b/g) || []).length, count ? 1 : 0);
    for (const post of posts) assert.equal(html.split('>' + post.title + '</a>').length, 2);
  }
});

test('provided and queried collections share one installed layout, including series and pricing', async () => {
  const names = ['author-list','tag-grid','tag-bar','related-posts','series-nav',
    'post-carousel','featured-posts','category-section','pricing-table','tier-comparison'];
  for (const name of names) {
    const manifest = (await getComponent(name))!;
    const templates = componentPartials(manifest);
    const parent = templates['components/' + name];
    const layout = templates['components/' + name + '-items'];
    assert.ok(layout, name);
    assert.ok(parent.includes('ghostcnStyles.useProvided'));
    assert.ok(parent.includes('{{#get '));
    assert.ok(parent.split('components/' + name + '-items').length >= 3);
    assert.ok(!layout.includes('{{#get '));
    if (name === 'series-nav') assert.equal(layout.split('<nav ').length, 2);
    if (name === 'pricing-table') assert.equal(layout.split('{{#foreach tiers}}').length, 2);
  }
});

import {test, expect} from '@playwright/test';
import {createRequire} from 'node:module';
import fs from 'node:fs';
const require = createRequire(import.meta.url);
const Handlebars = createRequire(new URL('../../packages/cli/package.json', import.meta.url))('handlebars');
const example = name => fs.readFileSync(new URL('../../docs/examples/'+name,import.meta.url),'utf8');
const manifests = require('../../registry/index.json').map(item=>require('../../registry/components/'+item.name+'.json'));

test('every recipe compiles and references installed component names',()=>{
  const snippets = JSON.parse(example('ghostcn.code-snippets'));
  expect(Object.keys(snippets)).toHaveLength(manifests.length);
  for(const m of manifests) expect(snippets['Ghostcn '+m.name].prefix).toBe('ghcn-'+m.name);
  for(const recipe of ['journal','long-read','membership','preferences','bookmark','search-results']){
    const source = example(recipe+'.hbs');
    Handlebars.precompile(source);
    for(const [,name] of source.matchAll(/"components\/([a-z-]+)"/g))expect(manifests.some(m=>m.name===name)).toBeTruthy();
  }
});

test('local story filtering and opt-in device bookmark recovery',async({page})=>{
  const hbs=Handlebars.create();
  hbs.registerHelper('t',label=>label);
  hbs.registerHelper('asset',file=>'/'+file);
  hbs.registerHelper('foreach',hbs.helpers.each);
  hbs.registerHelper('pagination',()=> '');
  hbs.registerPartial('components/search-trigger','<button>Search</button>');
  hbs.registerPartial('components/post-card','<h2>{{title}}</h2>');
  const search = hbs.compile(example('search-results.hbs').replace('{{!< default}}',''))({posts:[{title:'Autumn'},{title:'Winter'}]});
  const bookmark = hbs.compile(example('bookmark.hbs'))({});
  const fixture='<!doctype html><html lang="en"><style>'+example('reader-extras.css')+'</style><body>'+search+bookmark+
    '<article class="ghcn-article-content"><p style="height:1000px">First</p><p style="height:1000px">Second</p></article></body></html>';
  await page.route('**/js/reader-extras.js',route=>route.fulfill({contentType:'text/javascript',body:example('reader-extras.js')}));
  await page.route('**/recipe-fixture/',route=>route.fulfill({contentType:'text/html',body:fixture}));
  await page.goto('/recipe-fixture/');
  const filter=page.getByRole('searchbox');
  await filter.fill('autumn');
  await expect(page.getByText('Winter')).toBeHidden();
  await filter.fill('summer');
  await expect(page.locator('[data-empty]')).toBeVisible();
  await page.locator('[data-clear]').click();
  await expect(filter).toBeFocused();
  await expect(page.getByText('Winter')).toBeVisible();
  await page.getByText('Second',{exact:true}).evaluate(el=>el.scrollIntoView());
  await page.locator('[data-save]').click();
  await page.reload();
  await page.evaluate(()=>scrollTo(0,0));
  await page.locator('[data-resume]').click();
  await expect(page.getByText('Second',{exact:true})).toBeFocused();
  await page.locator('[data-remove]').click();
  await page.reload();
  await expect(page.locator('[data-resume]')).toBeHidden();
});


const {renderPreviewTemplate,previewDemoContext} = require('../../packages/cli/dist/utils/preview-renderer');
const partials = Object.fromEntries(manifests.map(m=>['components/'+m.name,m.files.find(f=>f.type==='partial').content]));
partials.pagination = partials['components/pagination'];

for (const id of ['journal','long-read','membership']) test(id+' recipe at both reading widths',async({page},testInfo)=>{
  // Supply a home route and editorial content where a live Ghost installation would
  // inject the page context, article HTML, post classes and pagination helper.
  const content = ['An independent home','A clear reading path','The next edition'].map((title,index)=>
    '<h2>'+title+'</h2><p>'+previewDemoContext.posts[index].excerpt+'</p>').join('');
  const source = example(id+'.hbs').replace('{{!< default}}','')
    .replace('{{#is "home"}}','{{#if posts}}').replace('{{/is}}','{{/if}}')
    .replace('{{#foreach posts limit="1"}}','{{#foreach posts}}{{#if @first}}').replace('{{/foreach}}','{{/if}}{{/foreach}}')
    .replace('{{pagination}}','{{> "pagination" pagination}}').replace('{{post_class}}','post').replace('{{content}}',content);
  const html=renderPreviewTemplate(partials,source,{access:id!=='membership',context:{...previewDemoContext,pagination:{page:1,pages:4,next:2}}});
  const css=fs.readFileSync(new URL('../../docs/dist/assets/preview-css.css',import.meta.url),'utf8');
  const scripts=manifests.filter(m=>source.includes('"components/'+m.name+'"')).flatMap(m=>m.files)
    .filter(f=>f.type==='js').map(f=>'<script>'+f.content+'</script>').join('');
  await page.setContent('<!doctype html><html lang="en"><meta charset="utf-8"><style>'+css+
    'body{margin:auto;padding:16px;max-width:1056px;background:var(--background);color:var(--foreground);font:16px/1.6 system-ui}main{min-width:0}.ghcn-article-content{max-width:68ch;margin:auto}.ghcn-starter-posts{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,300px),1fr));gap:20px;margin:32px auto}</style><main>'+html+'</main>'+scripts+'</html>');
  if (id==='journal') {
    await expect(page.locator('.gh-post-card')).toHaveCount(3);
    await expect(page.getByRole('heading',{name:previewDemoContext.posts[0].title})).toHaveCount(1);
  }
  if (id==='membership') {
    await expect(page.locator('.ghcn-member-cta')).toBeVisible();
    await expect(page.getByRole('heading',{name:'Compare membership plans'})).toBeVisible();
  }
  if (id==='long-read') {
    await expect(page.locator('.ghcn-toc__link')).toHaveCount(3);
    await expect(page.getByRole('heading',{name:previewDemoContext.title})).toHaveCount(1);
  }
  for (const width of [1200,390]) {
    await page.setViewportSize({width,height:860});
    expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width+1);
    await page.screenshot({path:testInfo.outputPath(id+'-'+width+'.png'),fullPage:true});
  }
});


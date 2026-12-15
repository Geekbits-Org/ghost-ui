import { createRequire } from 'node:module';
import { test, expect } from '@playwright/test';

const require = createRequire(new URL('../../packages/cli/package.json', import.meta.url));
const { generateThemeCss } = require('./dist/utils/theme');
const { renderPreviewTemplate } = require('./dist/utils/preview-renderer');
const asset = (name, type) => require('./dist/registry/components/' + name + '.json').files.find(f => f.type === type).content;

async function open(page, body) {
  await page.route('http://publication.test/**', route => route.fulfill({
    contentType: 'text/html', body: '<!doctype html><html><body>' + body + '</body></html>'
  }));
  await page.goto('http://publication.test/');
}

test('reader size inherits the publisher font, and reset removes all overrides', async ({ page }) => {
  const template = renderPreviewTemplate({'components/reader-controls': asset('reader-controls','partial')}, '{{> "components/reader-controls"}}');
  await open(page, template + '<article class="ghcn-article-content"><p>Reading</p></article>');
  await page.addScriptTag({content: asset('reader-controls','js')});
  const article = page.locator('article');
  await expect(article).not.toHaveAttribute('data-ghcn-font-family');
  await page.locator('[data-reader-size="lg"]').click();
  await expect(article).toHaveAttribute('data-ghcn-font-size','lg');
  expect(await page.evaluate(() => localStorage.getItem('ghcn-reader-font'))).toBeNull();
  await page.locator('[data-reader-font="mono"]').click();
  await expect(article).toHaveAttribute('data-ghcn-font-family','mono');
  await page.locator('[data-reader-reset]').click();
  await expect(article).not.toHaveAttribute('data-ghcn-font-family');
  await expect(article).not.toHaveAttribute('data-ghcn-font-size');
  expect(await page.evaluate(() => localStorage.length)).toBe(0);
});

test('membership actions follow the Ghost accent in both modes while secondary buttons keep their style', async ({page}) => {
  await open(page, '<a data-portal="signup" class="ghcn-button">Join</a><button class="gh-newsletter-btn">Subscribe</button><button class="ghcn-sticky-sub__btn">Sticky</button><button class="ghcn-subscribe-bar__button">Free</button><a class="ghcn-button ghcn-button--outline" data-portal="signup/free">Free</a>');
  const css = generateThemeCss({style:'css', baseColor:'doks', accentColor:'ghost', radius:'0.5rem'});
  await page.addStyleTag({content: css + ['newsletter-form','sticky-subscribe','subscribe-bar'].map(name=>asset(name,'style')).join('\n') + ':root{--ghost-accent-color:#385bc6}'});
  for (const mode of ['light','dark']) {
    await page.evaluate(mode=>document.documentElement.classList.toggle('dark-mode',mode==='dark'),mode);
    for(const control of await page.locator('a:not(.ghcn-button--outline),button').all()){
      await expect(control).toHaveCSS('background-color','rgb(56, 91, 198)');
      await expect(control).toHaveCSS('color','rgb(255, 255, 255)');
    }
    await expect(page.locator('.ghcn-button--outline')).not.toHaveCSS('background-color','rgb(56, 91, 198)');
  }
});

test('consent integration starts once and cleans up when permission is withdrawn', async ({page}) => {
  await open(page, '<button data-ghcn-cookie-open>Manage</button><div data-ghcn-cookie><button data-cookie-choice="accepted">Accept</button><button data-cookie-choice="declined">Decline</button></div>');
  await page.addScriptTag({content:asset('cookie-banner','js')});
  await page.evaluate(()=>{
    window.events = [];
    window.ghcnCookiePreferences.register(()=>{window.events.push('start');return ()=>window.events.push('stop');});
  });
  expect(await page.evaluate(()=>window.events)).toEqual([]);
  for (const choice of ['accepted','accepted','declined']) {
    await page.locator('[data-ghcn-cookie-open]').click();
    await page.locator('[data-cookie-choice='+choice+']').click();
  }
  expect(await page.evaluate(()=>window.events)).toEqual(['start','stop']);
});

test('a named feed uses its own final page after the server reorders lists', async ({page}) => {
  await open(page, '<div data-ghcn-feed><article><a href="/a">A</a></article></div><div data-ghcn-load-more data-feed-id="first"><a href="/page/2/" data-load-more-btn>More</a><span data-load-more-status></span></div>');
  await page.route('**/page/2/', route => route.fulfill({contentType:'text/html',body:
    '<div data-ghcn-feed><article><a href="/b">B</a></article></div><span hidden data-ghcn-feed-end="first"></span>' +
    '<div data-ghcn-feed><article><a href="/x">Wrong feed</a></article></div><span hidden data-ghcn-feed-end="other"></span>'}));
  await page.addScriptTag({content:asset('load-more','js')});
  await page.locator('[data-load-more-btn]').click();
  await expect(page.locator('article a')).toHaveText(['A','B']);
  await expect(page.locator('[data-load-more-btn]')).toBeHidden();
});

test('article titles, section headings and spacing honor publisher tokens', async ({page}) => {
  await open(page, '<div class="ghcn-post-header"><h1 class="ghcn-post-header__title">Story</h1></div><div class="ghcn-archive-header"><h1 class="ghcn-archive-header__title">Archive</h1></div><div class="ghcn-post-grid"><h2 class="ghcn-post-grid__title">Latest</h2><div class="ghcn-post-grid__grid"></div></div>');
  await page.addStyleTag({content:['post-header','archive-header','post-grid'].map(name=>asset(name,'style')).join('\n') + ':root{--ghcn-title-display:47px;--ghcn-title-section:29px;--ghcn-grid-gap:13px;--ghcn-font-display:Georgia;--ghcn-font-section:monospace}'});
  for(const el of await page.locator('h1').all()){
    await expect(el).toHaveCSS('font-size','47px');
    await expect(el).toHaveCSS('font-family','Georgia');
  }
  await expect(page.locator('h2')).toHaveCSS('font-size','29px');
  await expect(page.locator('h2')).toHaveCSS('font-family','monospace');
  await expect(page.locator('.ghcn-post-grid__grid')).toHaveCSS('gap','13px');
});

for (const style of ['css', 'tailwind']) {
  test(style + ': fixed primary colors apply to membership and honor explicit overrides', async ({page}) => {
    await open(page, '<div class="scope"><a data-portal="signup" class="ghcn-button">Join</a><button class="ghcn-button">Action</button></div>');
    const css = generateThemeCss({style, baseColor:'doks', accentColor:'orange', radius:'0.5rem'});
    await page.addStyleTag({content:css + ':root {--ghost-accent-color:#385bc6}'});
    const join = page.locator('a'), action = page.locator('button');
    for (const [mode, expected] of [['','rgb(194, 65, 12)'], ['dark','rgb(251, 146, 60)']]) {
      await page.locator('div').evaluate((el, mode)=>el.className = mode, mode);
      await expect(join).toHaveCSS('background-color',expected);
      await expect(action).toHaveCSS('background-color',expected);
    }
    await page.addStyleTag({content:'.dark {--ghcn-membership-accent:var(--ghost-accent-color)}'});
    await expect(join).toHaveCSS('background-color','rgb(56, 91, 198)');
    await expect(join).toHaveCSS('color','rgb(255, 255, 255)');
    await expect(action).toHaveCSS('background-color','rgb(251, 146, 60)');
  });

  test(style + ': default brand links and control text stay legible with a secondary accent', async ({page}) => {
    await open(page, '<nav class="ghcn-header"><div class="nav-current"><a href="/">Home</a></div></nav><button class="ghcn-button">Action</button>');
    const css = generateThemeCss({style, baseColor:'doks', accentColor:'ghost', radius:'0.5rem'});
    await page.addStyleTag({content:css + asset('site-header','style') + 'body{background:var(--background)} *{transition:none!important}'});
    const ratios = await page.evaluate(()=>{
      const ctx = document.createElement('canvas').getContext('2d');
      const rgb = color => {
        ctx.fillStyle=color;
        ctx.fillRect(0,0,1,1);
        return Array.from(ctx.getImageData(0,0,1,1).data.slice(0,3));
      };
      const luminance = color => rgb(color).reduce((y, v, i)=>{
        const c = v/255;
        return y + [0.2126,0.7152,0.0722][i]*(c<=.04045?c/12.92:((c+.055)/1.055)**2.4);
      },0);
      const contrast = (a,b) => (Math.max(a,b)+.05)/(Math.min(a,b)+.05);
      const root=document.documentElement, results=[];
      for (const mode of ['','dark-mode']) {
        root.className=mode;
        for (const color of ['#385bc6','#ff1a75','#fffacd','#111111','#ffff00','#fff','#000']) {
          root.style.setProperty('--ghost-accent-color',color);
          for (const secondary of ['Follow primary','Vermilion','Forest','Indigo','Monochrome']) {
            root.dataset.ghcnSecondary = secondary;
            const link=getComputedStyle(document.querySelector('a'));
            const btn=getComputedStyle(document.querySelector('button'));
            if (rgb(btn.backgroundColor).join() !== rgb(color).join()) throw Error(color+' became '+btn.backgroundColor+' on '+secondary);
            results.push(contrast(luminance(link.color),luminance(getComputedStyle(document.body).backgroundColor)),
              contrast(luminance(btn.color),luminance(btn.backgroundColor)));
          }
        }
      }
      return results;
    });
    expect(Math.min(...ratios)).toBeGreaterThanOrEqual(4.5);
    await page.locator('html').evaluate(el=>el.dataset.ghcnSecondary='Vermilion');
    const secondary=await page.locator('a').evaluate(el=>getComputedStyle(el).color);
    await page.locator('html').evaluate(el=>el.dataset.ghcnSecondary='Follow primary');
    await expect(page.locator('a')).not.toHaveCSS('color',secondary);
  });
}

import fs from 'node:fs';
import {test, expect} from '@playwright/test';
import {createRequire} from 'node:module';

const require = createRequire(import.meta.url);
const {renderPreviewTemplate, previewDemoContext} = require('../../packages/cli/dist/utils/preview-renderer');
const registry = require('../../registry/index.json').map(x => require('../../registry/components/' + x.name + '.json'));
const partials = Object.fromEntries(registry.map(m => ['components/'+m.name,m.files.find(f=>f.type==='partial').content]));

// Run the actual emitted assets together, without the docs' simulated form and navigation events.
async function mount(page, names, template, context = {}) {
  const html = renderPreviewTemplate(partials,template,{context:{...previewDemoContext,...context}});
  const assets = registry.filter(m=>names.includes(m.name)).flatMap(m=>m.files).filter(f=>f.type==='js');
  await page.route('**/test-fixture/',route=>route.fulfill({contentType:'text/html',body:
    '<!doctype html><meta charset="utf-8"><style>' + fs.readFileSync(new URL('../../docs/dist/assets/preview-css.css',import.meta.url),'utf8') + '</style>' + html +
    assets.map(f=>'<script>'+f.content+'</script>').join('')}));
  await page.goto('/test-fixture/');
}

test('a slow request, retry and exhausted feed preserve the reader’s place',async ({page})=>{
  await mount(page,['load-more'],'{{> "components/post-list"}}{{> "components/load-more"}}');
  const more = page.locator('[data-load-more-btn]');
  const next = await more.evaluate(a=>a.href);
  let hits=0, release;
  const wait = new Promise(resolve=>{release=resolve});
  await page.route(next,async route=>{
    hits++;
    if (hits===1) return route.fulfill({contentType:'text/html',body:'<div data-ghcn-feed><article>Missing target</article></div>'});
    await wait;
    return route.fulfill({contentType:'text/html',body:'<div data-ghcn-feed><article><h3><a href="/story/">New story</a></h3></article></div>'});
  });
  await more.press('Enter');
  await expect(page.getByRole('link',{name:'Open next page'})).toBeVisible();
  await more.press('Enter');
  await expect(more).toHaveAttribute('aria-busy','true');
  await more.press('Enter');
  release();
  await expect(page.getByRole('link',{name:'New story'})).toBeFocused();
  await expect(more).toBeHidden();
  await expect(page.locator('[data-load-more-status]')).toHaveText('All stories loaded.');
  expect(hits).toBe(2);
});

test('cookie preferences yield to the reader and suppress the floating prompt',async ({page})=>{
  await page.setViewportSize({width:390,height:800});
  await mount(page,['sticky-subscribe','mobile-dock','cookie-banner'],
    '<main style="height:3000px"><button data-ghcn-cookie-open>Reopen</button></main>{{> "components/sticky-subscribe"}}{{> "components/mobile-dock"}}{{> "components/cookie-banner"}}');
  const sticky=page.locator('[data-ghcn-sticky-sub]');
  await expect(sticky).toHaveAttribute('inert','');
  const cookie=page.locator('[data-ghcn-cookie]');
  const dock=page.locator('.ghcn-mobile-dock');
  const box=await cookie.boundingBox();
  expect(box.y+box.height).toBeLessThanOrEqual((await dock.boundingBox()).y);
  await page.locator('[data-cookie-choice="accepted"]').click();
  await page.reload();
  await expect(cookie).toBeHidden();
  await page.evaluate(()=>scrollTo(0,1600));
  await expect(sticky).toBeVisible();
  await page.evaluate(()=>window.ghcnCookiePreferences.open());
  await expect(sticky).toBeHidden();
  await page.locator('[data-cookie-choice="declined"]').click();
  expect(await page.evaluate(()=>window.ghcnCookiePreferences.choice)).toBe('declined');
});

test('signup keeps a stable button, blocks repeat submission and recovers the email',async ({page})=>{
  await mount(page,['newsletter-form'],'{{> "components/newsletter-form" showEmail=true}}');
  const form=page.locator('form');
  const submit=form.locator('[type=submit]');
  const email=page.getByRole('textbox');
  await email.fill('test@example.test');
  const width=(await submit.boundingBox()).width;
  await form.evaluate(node=>{
    node.dataset.calls='0';
    node.addEventListener('submit',e=>{
      e.preventDefault();
      node.dataset.calls=String(Number(node.dataset.calls)+1);
      node.classList.add('loading');
    });
  });
  await submit.click();
  await expect(submit).toHaveAccessibleName('Sending…');
  expect((await submit.boundingBox()).width).toBe(width);
  await form.evaluate(node=>node.requestSubmit());
  await expect(form).toHaveAttribute('data-calls','1');
  await form.evaluate(node=>node.classList.replace('loading','error'));
  await expect(email).toHaveValue('test@example.test');
  await expect(email).toBeEditable();
  await submit.click();
  await form.evaluate(node=>node.classList.replace('loading','success'));
  await expect(form.getByRole('status')).toContainText('test@example.test');
  await page.getByRole('button',{name:'Change email'}).click();
  await expect(email).toBeFocused();
  await expect(email).toHaveValue('test@example.test');
});

test('two questions stay independent and a failed switch save keeps focus',async ({page})=>{
  await mount(page,['switch'],'{{> "components/radio-group" name="one"}}{{> "components/radio-group" name="two"}}{{> "components/switch" saveKey="digest"}}');
  await page.locator('[name=one]').nth(1).check({force:true});
  await expect(page.locator('[name=two]').first()).toBeChecked();
  await page.evaluate(()=>document.addEventListener('ghcn:save',e=>e.detail.waitUntil(Promise.reject(Error('offline')))));
  const toggle=page.getByRole('switch');
  await toggle.press('Space');
  await expect(page.getByRole('status')).toContainText('Could not save');
  await expect(toggle).not.toBeChecked();
  await expect(toggle).toBeFocused();
});

test('notifications start empty and coalesce duplicates',async ({page})=>{
  await mount(page,['toast'],'{{> "components/toast"}}');
  const notices=page.locator('.ghcn-toast');
  await expect(notices).toHaveCount(0);
  await page.evaluate(()=>{for(let i=0;i<5;i++) window.ghcnToast('Saved','success')});
  await expect(notices).toHaveCount(1);
  await notices.getByRole('button').press('Enter');
  await expect(notices).toHaveCount(0);
});

test('long-copy, RTL and reduced motion stay usable on a narrow screen',async ({page})=>{
  await page.setViewportSize({width:320,height:710});
  await page.emulateMedia({reducedMotion:'reduce'});
  await mount(page,['tooltip','tabs'],'<main dir="rtl">{{> "components/tooltip" label="Explain" content=long}}{{> "components/tabs" tab1Label="One" tab1Body="First" tab2Label="Two" tab2Body="Second"}}</main>',{long:'A long explanation '.repeat(4)});
  const trigger=page.getByRole('button',{name:'Explain'});
  await trigger.focus();
  const bubble=page.getByRole('tooltip');
  await expect(bubble).toBeVisible();
  const box=await bubble.boundingBox();
  expect(box.x).toBeGreaterThanOrEqual(0);
  expect(box.x+box.width).toBeLessThanOrEqual(320);
  await trigger.press('Escape');
  await expect(page.locator('[role=tooltip]')).toBeHidden();
  await page.getByRole('tab',{name:'One'}).press('ArrowLeft');
  await expect(page.getByRole('tab',{name:'Two'})).toBeFocused();
  await expect(page.getByRole('tabpanel')).toHaveText('Second');
});

test('pending labels hold their width and preserve keyboard focus',async ({page})=>{
  await mount(page,['button'],'<form>{{> "components/button" type="submit" text="Save" pendingText="Saving changes…"}}</form>');
  await page.evaluate(()=>{
    document.addEventListener('submit',event=>event.preventDefault());
    document.addEventListener('ghcn:pending',event=>{
      event.detail.waitUntil(new Promise(resolve=>window.finish=resolve));
    });
  });
  const button=page.getByRole('button');
  const width=(await button.boundingBox()).width;
  await button.press('Enter');
  await expect(button).toHaveAccessibleName('Saving changes…');
  expect((await button.boundingBox()).width).toBe(width);
  await page.evaluate(()=>window.finish());
  await expect(button).toHaveAccessibleName('Save');
  await expect(button).toBeFocused();
});

test('the standalone gallery works offline with mobile controls and a working simulated form',async ({page})=>{
  const errors=[];
  page.on('pageerror',error=>errors.push(error.message));
  await page.goto(new URL('../../docs/dist/showcase.html',import.meta.url).href);
  await expect(page.locator('nav a')).toHaveCount(registry.length);
  const frame=page.frameLocator('iframe');
  await page.locator('nav a[href="#tabs"]').click();
  await frame.getByRole('tab',{name:'Styling'}).click();
  await expect(frame.getByRole('tab',{selected:true})).toHaveText('Styling');
  await page.setViewportSize({width:390,height:800});
  await page.locator('#picker').selectOption('newsletter-form');
  await page.locator('#scheme').selectOption('dark');
  await frame.getByRole('textbox').fill('demo@example.test');
  await frame.getByRole('button',{name:'Subscribe',exact:true}).click();
  await expect(frame.getByRole('button',{name:'Change email'})).toBeVisible();
  expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(390);
  expect(errors).toEqual([]);
});


test('a five-level path keeps ancestors accessible and closes on Escape',async ({page})=>{
  await page.setViewportSize({width:320,height:760});
  await mount(page,['breadcrumbs'],'{{> "components/breadcrumbs" sectionHref="/archive/" collectionHref="/issues/"}}');
  const button=page.getByRole('button',{name:'Full path'});
  await button.press('Enter');
  const home=page.getByRole('link',{name:'Home'});
  await expect(home).toBeVisible();
  expect(await page.locator('meta[itemprop=position]').evaluateAll(nodes=>nodes.map(n=>n.content))).toEqual(['1','2','3','4','5']);
  await home.press('Escape');
  await expect(button).toBeFocused();
  await expect(home).toBeHidden();
});

test('contact validation clears on correction and failed submission retains a multiline draft',async ({page})=>{
  await mount(page,['contact-form'],'{{> "components/contact-form" action="/test-contact" asyncSubmit=true}}');
  await page.route('**/test-contact',route=>route.fulfill({status:503}));
  await page.locator('[name=name]').fill('Reader');
  const email=page.locator('[name=email]');
  await email.fill('invalid');
  await email.press('Tab');
  await expect(email).toHaveAttribute('aria-invalid','true');
  await email.fill('reader@example.test');
  await expect(email).toHaveAttribute('aria-invalid','false');
  const message=page.locator('textarea');
  await message.fill('Line one');
  await message.press('Enter');
  await message.pressSequentially('Line two');
  await page.locator('[type=submit]').click();
  await expect(page.getByRole('status')).toContainText('draft is still here');
  await expect(message).toHaveValue('Line one\nLine two');
  await expect(message).toBeEditable();
});

test('FAQ supports additional native questions through its block',async ({page})=>{
  await mount(page,['faq-section'],'{{#> "components/faq-section" q1="First" a1="One"}}<details id="extra"><summary>Another question</summary>Another answer</details>{{/components/faq-section}}');
  await page.evaluate(()=>location.hash='extra');
  await expect(page.locator('#extra')).toHaveJSProperty('open',true);
});


import { test, expect } from '@playwright/test';
import { createGhostFixture } from './ghost-fixture.mjs';
import { textContrast } from '../helpers/contrast.mjs';

let fixture;
test.beforeAll(async () => { fixture = await createGhostFixture(process.env.GHOST_E2E_ROOT); });
test.afterAll(async () => { if (fixture) await fixture.close(); });

async function checkLayout(page) {
  const dimensions = await page.evaluate(() => ({ width: document.documentElement.clientWidth, scroll: document.documentElement.scrollWidth }));
  expect(dimensions.scroll, 'No horizontal document overflow').toBeLessThanOrEqual(dimensions.width + 1);
  // Ghost lazily loads article images and deliberately hides empty audio thumbnails.
  for (const image of await page.locator('img').all()) {
    if (!await image.isVisible()) continue;
    await image.scrollIntoViewIfNeeded();
    await expect.poll(() => image.evaluate(img => img.complete && img.naturalWidth > 0), { message: `Visible Ghost image loads: ${await image.getAttribute('src')}`, timeout: 10000 }).toBe(true);
  }
}

for (const style of ['css', 'tailwind']) for (const scheme of ['Light', 'Dark', 'Auto'])
for (const viewport of [{ width: 1280, height: 900 }, { width: 390, height: 844 }])
for (const colorScheme of scheme === 'Auto' ? ['light', 'dark'] : [scheme.toLowerCase()]) {
  test(`${style} ${scheme} ${viewport.width}px ${colorScheme}: live Ghost layouts, editor cards, reading navigation and member access`, async ({ browser }, testInfo) => {
    const theme = fixture.themes.find(theme => theme.style === style && theme.scheme === scheme);
    await fixture.activate(theme);
      await test.step(`${viewport.width}px ${colorScheme}`, async () => {
        const context = await browser.newContext({ viewport, colorScheme });
        // Fixtures never send subscription emails or perform payment requests.
        await context.route('**/*', async route => {
          const request = route.request();
          if (!['GET', 'HEAD'].includes(request.method())) return route.abort();
          if (request.url().startsWith('https://js.stripe.com/')) return route.abort();
          return route.continue();
        });
        const page = await context.newPage();
        const errors = [];
        page.on('pageerror', error => errors.push(error.message));
        try {
          expect((await page.goto(fixture.url)).status()).toBe(200);
          await expect(page.locator('.ghcn-header')).toBeVisible();
          await expect(page.locator('.gh-post-card').first()).toBeVisible();
          await expect(page.locator('.gh-newsletter-form')).toBeVisible();
          await expect(page.locator('.gh-newsletter-btn').first()).toHaveCSS('background-color', 'rgb(56, 91, 198)');
          await expect(page.locator('html')).toHaveAttribute('data-ghcn-secondary', 'Follow primary');
          const primitives = page.locator('.primitive-test');
          await expect(page.locator('.gh-newsletter-form [data-ghcn-change-email]')).toBeHidden();
          await expect(primitives.locator('input[name="first-question"]:checked')).toHaveCount(1);
          await expect(primitives.locator('input[name="second-question"]:checked')).toHaveCount(1);
          await expect(primitives.locator('.custom-primitive-card')).toHaveCSS('padding', '32px');
          await expect(primitives.locator('.custom-primitive-button')).toHaveAttribute('data-variant', 'outline');
          await expect(primitives.locator('.custom-primitive-button')).toHaveAttribute('data-size', 'sm');
          const primitivePurple = await primitives.locator('.custom-primitive-button').evaluate(el => {
            const canvas = document.createElement('canvas'); const ctx = canvas.getContext('2d');
            ctx.fillStyle = getComputedStyle(el).backgroundColor; ctx.fillRect(0, 0, 1, 1);
            return [...ctx.getImageData(0, 0, 1, 1).data];
          });
          expect(primitivePurple).toEqual(style === 'tailwind' ? [152, 16, 250, 255] : [147, 51, 234, 255]);
          await expect(primitives.locator('.disabled-link')).not.toHaveAttribute('href');
          await expect(primitives.locator('.disabled-link')).toHaveAttribute('aria-disabled', 'true');
          await expect(primitives.locator('.disabled-button')).toBeDisabled();
          await expect(primitives.getByLabel('Example email (required)')).toHaveAttribute('aria-describedby', 'primitive-email-hint');
          await expect(primitives.getByRole('status')).toContainText('Your theme, your components');
          await expect(primitives.locator('.custom-post-grid .custom-grid-card').first()).toBeVisible();
          await expect(primitives.locator('.custom-author-list .custom-author-card').first()).toBeVisible();
          await expect(primitives.locator('.custom-tag-grid .custom-tag-card').first()).toBeVisible();
          await expect(primitives.locator('.custom-tag-grid .custom-tag-button').first()).toHaveAttribute('href', /\/tag\//);
          await expect(primitives.locator('.custom-archive-header .custom-archive-badge')).toContainText('Topic');
          await expect(page.locator('.pricing-test .custom-card').first()).toHaveCSS('padding', '32px');
          for (const instance of ['.pricing-test', '.pricing-light-test', '.pricing-dark-test']) {
            const text = page.locator(`${instance} .gh-pricing-card-title, ${instance} .gh-pricing-description, ${instance} .gh-pricing-benefits li, ${instance} .gh-pricing-price, ${instance} .gh-pricing-price span`);
            expect(await text.count()).toBeGreaterThan(0);
            for (const element of await text.all()) expect(await textContrast(element, '.gh-pricing-card'), `${instance} text contrast`).toBeGreaterThanOrEqual(4.5);
          }
          const customButton = page.locator('.pricing-test .custom-button').first();
          await expect(customButton).toBeVisible();
          const purple = await customButton.evaluate(el => {
            // Resolve colors through the browser; Tailwind 4 may return oklch instead of rgb.
            const canvas = document.createElement('canvas'); const ctx = canvas.getContext('2d');
            ctx.fillStyle = getComputedStyle(el).backgroundColor; ctx.fillRect(0, 0, 1, 1);
            return [...ctx.getImageData(0, 0, 1, 1).data];
          });
          expect(purple[0]).toBeGreaterThan(100); expect(purple[1]).toBeLessThan(100); expect(purple[2]).toBeGreaterThan(180);
          const headerClass = await page.locator('html').getAttribute('class');
          const classes = [scheme === 'Auto' && 'auto-color', colorScheme === 'dark' && 'dark-mode', colorScheme === 'dark' && 'dark'].filter(Boolean);
          expect((headerClass || '').split(/\s+/).filter(Boolean).sort()).toEqual(classes.sort());
          await expect(page.locator('html')).toHaveAttribute('data-theme', colorScheme);
          const background = await page.locator('body').evaluate(el => getComputedStyle(el).backgroundColor);
          expect(background).toBe(colorScheme === 'dark' ? 'rgb(9, 9, 11)' : 'rgb(255, 255, 255)');
          await checkLayout(page);
          if (viewport.width === 390) {
            const toggle = page.locator('summary[aria-label="Menu"]');
            await toggle.focus();
            await toggle.press('Enter');
            await expect(page.locator('.ghcn-header__panel')).toBeVisible();
            await toggle.press('Escape');
            await expect(page.locator('.ghcn-header__panel')).toBeHidden();
            await expect(toggle).toBeFocused();
          }
          expect((await page.goto(`${fixture.url}/editor-cards/`)).status()).toBe(200);
          await expect(page.locator('.ghcn-article-content > h2').first()).toHaveText('Getting started');
          await expect(page.locator('.toc-test')).toBeVisible();
          await expect(page.locator('.toc-second')).toBeVisible();
          const links = page.locator('.toc-test .ghcn-toc__link');
          await expect(links).toHaveCount(3);
          await expect(page.locator('.toc-second .toc-second-link')).toHaveCount(3);
          await expect(page.locator('.toc-test .toc-first-link')).toHaveCount(3);
          await expect(page.locator('.toc-test .toc-second-link')).toHaveCount(0);
          const targets = await links.evaluateAll(links => links.map(link => link.getAttribute('href')));
          expect(new Set(targets).size).toBe(targets.length);
          await links.nth(1).focus(); await links.nth(1).press('Enter');
          await expect(page.locator('.ghcn-article-content > h3')).toBeFocused();
          await expect(page.locator('.ghcn-tag-list')).toContainText('Reading');
          await expect(page.locator('.ghcn-tag-list')).not.toContainText('test-internal');
          await expect(page.locator('.ghcn-post-navigation [rel="prev"]')).toHaveAttribute('href', /first-story/);
          await expect(page.locator('.ghcn-post-navigation [rel="next"]')).toHaveAttribute('href', /last-story/);
          await expect(page.locator('.ghcn-related__card')).toHaveCount(3);
          expect(await page.locator('.ghcn-related__card a').evaluateAll(links => links.some(link => link.href.includes('/editor-cards/')))).toBe(false);
          for (const type of ['image', 'gallery', 'callout', 'button', 'bookmark', 'toggle', 'video', 'audio', 'product', 'header', 'signup']) await expect(page.locator(`.kg-${type}-card`)).toBeVisible();
          await page.locator('.kg-toggle-card button').click();
          await expect(page.locator('.kg-toggle-content')).toBeVisible();
          await checkLayout(page);
          // Exercise the actual comments UI iframe, not a mocked replacement.
          const comments = page.locator('iframe[title="comments-frame"]');
          await expect(comments).toBeVisible({ timeout: 45000 });
          expect(await comments.evaluate(el => getComputedStyle(el).colorScheme)).toBe('normal');
          await expect(page.frameLocator('iframe[title="comments-frame"]').getByText('Start the conversation', { exact: false })).toBeVisible();
          await page.screenshot({ path: testInfo.outputPath(`${style}-${scheme}-${viewport.width}-${colorScheme}.png`), fullPage: true });
          // Protected text must not leak; a single custom CTA should be shown instead.
          await page.goto(`${fixture.url}/members-story/`);
          await expect(page.locator('.ghcn-article-content')).not.toContainText('Private text sentinel');
          await expect(page.locator('.ghcn-member-cta')).toHaveCount(1);
          await context.addCookies(fixture.cookies('free'));
          await page.reload();
          await expect(page.locator('.ghcn-article-content')).toContainText('Private text sentinel members-story');
          await expect(page.locator('.ghcn-header__actions')).toContainText('Account');
          await page.goto(`${fixture.url}/paid-story/`);
          await expect(page.locator('.ghcn-article-content')).not.toContainText('Private text sentinel');
          await context.clearCookies(); await context.addCookies(fixture.cookies('paid'));
          await page.reload();
          await expect(page.locator('.ghcn-article-content')).toContainText('Private text sentinel paid-story');
          await page.goto(`${fixture.url}/empty-headings/`);
          await expect(page.locator('.toc-test')).toBeHidden();
          await expect(page.locator('.toc-second')).toBeHidden();
          await expect(page.locator('.ghcn-tag-list')).toHaveCount(0);
          await expect(page.locator('.ghcn-post-navigation [rel="next"]')).toHaveCount(0);
          await page.goto(`${fixture.url}/first-story/`);
          await expect(page.locator('.ghcn-post-navigation [rel="prev"]')).toHaveCount(0);
          await page.goto(`${fixture.url}/untagged-story/`);
          await expect(page.locator('.ghcn-related__card')).toHaveCount(3);
          await expect(page.locator('.toc-test .ghcn-toc__link')).toHaveCount(2);
          expect(await page.locator('.ghcn-article-content h2, .ghcn-article-content h3').evaluateAll(headings => new Set(headings.map(h => h.id)).size)).toBe(2);
          expect(errors, 'No browser JavaScript errors').toEqual([]);
        } finally { await context.close(); }
      });
  });
}

for (const style of ['css', 'tailwind']) for (const signup of ['none', 'invite']) {
  test(`${style}: real Ghost ${signup === 'none' ? 'disabled' : 'invite-only'} membership`, async ({ page }) => {
    await fixture.activate(fixture.themes.find(theme => theme.style === style && theme.scheme === 'Light'), signup);
    await page.goto(fixture.url);
    await expect(page.locator('.gh-newsletter-form')).toHaveCount(0);
    await expect(page.locator('.gh-pricing')).toHaveCount(0);
    await expect(page.locator('.ghcn-header a[data-portal="signup"]')).toHaveCount(0);
    await expect(page.locator('.ghcn-header')).toBeVisible();
    if (signup === 'invite') await expect(page.locator('.ghcn-header__signin')).toBeVisible();
    await page.goto(fixture.url + '/membership/');
    await expect(page.locator('main [data-portal^="signup"], main [data-members-form]')).toHaveCount(0);
    if (signup === 'invite') await expect(page.locator('main [data-portal="signin"]')).toBeVisible();
    else await expect(page.locator('main')).toContainText('Membership is closed.');
  });
}

for (const style of ['css', 'tailwind']) {
  test(style + ': custom and slug templates display live directory data', async ({ page }) => {
    await fixture.activate(fixture.themes.find(theme => theme.style === style && theme.scheme === 'Light'));
    await page.setViewportSize({width: 375, height: 800});
    for (const slug of ['topics', 'authors', 'membership']) {
      expect((await page.goto(fixture.url + '/' + slug + '/')).status()).toBe(200);
      const main = page.locator('main');
      await expect(main.locator('h1')).toHaveCount(1);
      expect((await main.innerText()).match(/Directory introduction/g)).toHaveLength(1);
      if (slug === 'topics') {
        await expect(main.locator('a[href*="/tag/reading/"]').first()).toBeVisible();
        await expect(main).not.toContainText('#test-internal');
      } else if (slug === 'authors') {
        await expect(main.locator('a[href*="/author/test-author/"]').first()).toBeVisible();
        await expect(main).toContainText('Ghostcn Test Author');
      } else {
        await expect(main.locator('[data-portal="signin"]')).toBeVisible();
        await expect(main.locator('.ghcn-subscribe-bar, .gh-pricing').first()).toBeVisible();
      }
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(376);
    }
  });
}

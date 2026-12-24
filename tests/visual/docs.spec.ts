import { readdirSync, readFileSync } from 'node:fs';
import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

// The docs site at sweepframe.dev: every page screenshotted and checked with axe.
const docs = 'http://localhost:4175';
// Every built page, found on disk, so a new page is tested without being listed here.
const dist = 'apps/docs/dist';
const pages = (readdirSync(dist, { recursive: true }) as string[])
  .filter((file) => file.endsWith('index.html'))
  .map((file) => file.replace(/\\/g, '/').replace(/index\.html$/, ''))
  // A redirect page has nothing to test.
  .filter(
    (path) => !readFileSync(`${dist}/${path}index.html`, 'utf8').includes('http-equiv="refresh"'),
  )
  .sort();

for (const path of pages) {
  const name = path.replace(/\/$/, '').replaceAll('/', '-') || 'home';
  test(`docs ${name}`, async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 900 });
    // Reduced motion holds the cascades and counting readouts still for the screenshot.
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto(`${docs}/${path}`);
    await page.locator('sf-frame:defined').first().waitFor();
    await page.evaluate(() => document.fonts.ready);
    await expect(page).toHaveScreenshot(`docs-${name}.png`, { fullPage: true });
    const results = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
      .analyze();
    expect(results.violations).toEqual([]);
  });
}

test('the current page is marked in the navigation', async ({ page }) => {
  await page.goto(`${docs}/themes/`);
  await expect(page.getByRole('link', { name: 'Themes' })).toHaveAttribute('aria-current', 'page');
  await expect(page.locator('[aria-current]')).toHaveCount(1);
});

test('the display settings change every demo and are remembered', async ({ page }) => {
  await page.goto(`${docs}/components/button/`);
  await page.locator('sf-button:defined').first().waitFor();
  const primary = () =>
    page.evaluate(() =>
      getComputedStyle(document.body).getPropertyValue('--sf-color-primary').trim(),
    );
  const before = await primary();
  await page.getByLabel('Theme').selectOption('emissary');
  await page.getByLabel('Density').selectOption('comfortable');
  expect(await primary()).not.toBe(before);
  await expect(page.locator('html')).toHaveAttribute('data-sf-density', 'comfortable');
  // The choice carries to the next page.
  await page.goto(`${docs}/layouts/`);
  await expect(page.locator('html')).toHaveAttribute('data-sf-theme', 'emissary');
  await expect(page.getByLabel('Theme')).toHaveValue('emissary');
});

test('the Motion setting pauses the loops on the page and is remembered', async ({ page }) => {
  await page.goto(`${docs}/components/data-cascade/`);
  await page.locator('sf-data-cascade:defined').first().waitFor();
  const cells = () =>
    page
      .locator('sf-data-cascade')
      .first()
      .evaluate((el) => el.shadowRoot?.textContent);
  const first = await cells();
  await page.waitForTimeout(1200);
  expect(await cells()).not.toBe(first);
  await page.getByLabel('Motion').selectOption('paused');
  await page.waitForTimeout(300);
  const held = await cells();
  await page.waitForTimeout(1200);
  expect(await cells()).toBe(held);
  await page.goto(`${docs}/components/strip/`);
  await expect(page.locator('html')).toHaveAttribute('data-sf-motion', 'paused');
  const states = await page.evaluate(() => document.getAnimations().map((a) => a.playState));
  expect(states.length).toBeGreaterThan(0);
  expect(new Set(states)).toEqual(new Set(['paused']));
});

test('on a phone no page is wider than the screen, and wide demos scroll in their own box', async ({
  browser,
}) => {
  const context = await browser.newContext({
    viewport: { width: 360, height: 740 },
    hasTouch: true,
    reducedMotion: 'reduce',
  });
  const page = await context.newPage();
  for (const path of [
    '/',
    '/layouts/',
    '/components/hook/',
    '/components/sweep/',
    '/components/radial/',
    '/components/strip/',
    '/guide/controls/',
  ]) {
    await page.goto(`${docs}${path}`);
    await page.locator('sf-frame:defined').first().waitFor();
    await page.waitForTimeout(200);
    const width = await page.evaluate(() => document.documentElement.scrollWidth);
    expect(width, path).toBeLessThanOrEqual(360);
  }
  // A demo that scrolls sideways can be reached with the keyboard.
  await page.goto(`${docs}/components/sweep/`);
  await expect(page.locator('.docs-stage[tabindex="0"]').first()).toBeVisible();
  // The settings start folded away, and open on request.
  await expect(page.getByLabel('Theme')).toBeHidden();
  await page.getByText('Display settings').click();
  await expect(page.getByLabel('Theme')).toBeVisible();
  await context.close();
});

test('every page carries a link preview with an absolute image that exists', async ({ page }) => {
  for (const path of ['/', '/components/radial/', '/guide/controls/']) {
    await page.goto(`${docs}${path}`);
    const meta = (name: string) =>
      page.locator(`meta[property="${name}"], meta[name="${name}"]`).getAttribute('content');
    expect(await meta('og:image')).toBe('https://sweepframe.dev/social.png');
    expect(await meta('og:url')).toBe(`https://sweepframe.dev${path}`);
    expect(await meta('twitter:card')).toBe('summary_large_image');
    expect(await meta('og:title')).toBeTruthy();
    expect(await meta('og:description')).toBeTruthy();
  }
  const image = await page.request.get(`${docs}/social.png`);
  expect(image.status()).toBe(200);
  expect(image.headers()['content-type']).toContain('image/png');
});

test('a component page lists its reference from the manifest', async ({ page }) => {
  await page.goto(`${docs}/components/tabs/`);
  await expect(page.getByRole('heading', { name: 'Reference: sf-tabs' })).toBeVisible();
  await expect(page.getByRole('rowheader', { name: 'orientation' })).toBeVisible();
  await expect(page.getByRole('rowheader', { name: 'sf-change' })).toBeVisible();
});

test('the chart layout steers with the direction pad', async ({ page }) => {
  await page.goto(`${docs}/layouts/`);
  await page.locator('#showcase-dpad:defined').waitFor();
  await page
    .getByRole('group', { name: 'Steer the craft' })
    .getByRole('button', { name: 'Right' })
    .click();
  await expect
    .poll(() =>
      page
        .locator('#showcase-position')
        .evaluate((el: HTMLElement & { value: string }) => el.value),
    )
    .toBe('55 50');
});

test('a long page scrolls inside the frame and never behind it', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.goto(`${docs}/layouts/`);
  await page.locator('#showcase-dpad:defined').waitFor();
  const heights = await page.evaluate(() => [document.documentElement.scrollHeight, innerHeight]);
  expect(heights[0]).toBe(heights[1]);
});

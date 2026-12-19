import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

// The docs site at sweepframe.dev: every page screenshotted and checked with axe.
const docs = 'http://localhost:4175';
const pages = [
  '',
  'guide/',
  'guide/controls/',
  'guide/displays/',
  'guide/alerts/',
  'guide/styling/',
  'guide/frameworks/',
  'themes/',
  'elements/',
  'about/',
];

for (const path of pages) {
  const name = path.replace(/\/$/, '').replace('/', '-') || 'home';
  test(`docs ${name}`, async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 900 });
    await page.goto(`${docs}/${path}`);
    await page.locator('sf-frame:defined').waitFor();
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

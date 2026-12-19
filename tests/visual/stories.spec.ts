import { readFileSync } from 'node:fs';
import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

// Every Storybook story, in both eras: a screenshot and an axe check at WCAG 2.2 AA.
const storybook = 'http://localhost:4174';
const index = JSON.parse(readFileSync('apps/storybook/dist/index.json', 'utf8')) as {
  entries: Record<string, { type: string }>;
};
const stories = Object.entries(index.entries)
  .filter(([, entry]) => entry.type === 'story')
  .map(([id]) => id);

for (const id of stories) {
  for (const era of ['late', 'early']) {
    test(`story ${id} ${era}`, async ({ page }) => {
      await page.setViewportSize({ width: 1100, height: 700 });
      await page.goto(`${storybook}/iframe.html?id=${id}&viewMode=story&globals=era:${era}`);
      await page.locator('#storybook-root').waitFor();
      await page.evaluate(() => document.fonts.ready);
      await expect(page).toHaveScreenshot(`story-${id}-${era}.png`);
      const results = await new AxeBuilder({ page })
        .include('#storybook-root')
        .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
        .analyze();
      expect(results.violations).toEqual([]);
    });
  }
}

import { readFileSync } from 'node:fs';
import AxeBuilder from '@axe-core/playwright';
import { expect, type Page, test } from '@playwright/test';

// Every Storybook story, in both frames: a screenshot and an axe check at WCAG 2.2 AA.
const storybook = 'http://localhost:4174';
const index = JSON.parse(readFileSync('apps/storybook/dist/index.json', 'utf8')) as {
  entries: Record<string, { type: string }>;
};
const stories = Object.entries(index.entries)
  .filter(([, entry]) => entry.type === 'story')
  .map(([id]) => id);

// Storybook's accessibility addon runs axe in the same frame after each render, and axe
// refuses to start while another run is in progress, so retry briefly.
async function axe(page: Page) {
  for (let attempt = 0; ; attempt++) {
    try {
      const results = await new AxeBuilder({ page })
        .include('#storybook-root')
        .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
        .analyze();
      return results.violations;
    } catch (error) {
      if (attempt >= 10 || !String(error).includes('Axe is already running')) throw error;
      await page.waitForTimeout(300);
    }
  }
}

for (const id of stories) {
  for (const frame of ['standard', 'narrow']) {
    test(`story ${id} ${frame}`, async ({ page }) => {
      await page.setViewportSize({ width: 1100, height: 700 });
      // The data cascade changes on a timer; reduced motion holds it still for the screenshot.
      if (id.includes('data-cascade')) await page.emulateMedia({ reducedMotion: 'reduce' });
      await page.goto(`${storybook}/iframe.html?id=${id}&viewMode=story&globals=frame:${frame}`);
      await page.locator('#storybook-root').waitFor();
      await page.evaluate(() => document.fonts.ready);
      await expect(page).toHaveScreenshot(`story-${id}-${frame}.png`);
      expect(await axe(page)).toEqual([]);
    });
  }
}

// Every theme on the console composition and the button and toggle states: a screenshot
// and an axe check, so each theme's colors are tested in real components.
const themes = ['relics', 'haven', 'all-good-things', 'emissary', 'tapestry', 'qpid', 'bynar'];
const themed = [
  'compositions-console--console',
  'elements-sf-button--tones',
  'elements-sf-toggle--states',
  'elements-sf-alert--levels',
];
for (const theme of themes) {
  for (const id of themed) {
    test(`theme ${theme} ${id}`, async ({ page }) => {
      await page.setViewportSize({ width: 1100, height: 700 });
      await page.goto(`${storybook}/iframe.html?id=${id}&viewMode=story&globals=theme:${theme}`);
      await page.locator('#storybook-root').waitFor();
      await page.evaluate(() => document.fonts.ready);
      await expect(page).toHaveScreenshot(`theme-${theme}-${id}.png`);
      expect(await axe(page)).toEqual([]);
    });
  }
}

// The compact and comfortable densities on pages that mix controls and content: a
// screenshot, an axe check, and the 24px target height for every button and switch.
const dense = [
  'compositions-console--console',
  'compositions-displays--sensor-log',
  'compositions-displays--diagnostics',
  'elements-sf-button--tones',
  'elements-sf-tabs--horizontal',
];
for (const density of ['compact', 'comfortable']) {
  for (const id of dense) {
    test(`density ${density} ${id}`, async ({ page }) => {
      await page.setViewportSize({ width: 1100, height: 700 });
      await page.goto(
        `${storybook}/iframe.html?id=${id}&viewMode=story&globals=density:${density}`,
      );
      await page.locator('#storybook-root').waitFor();
      await page.evaluate(() => document.fonts.ready);
      await expect(page).toHaveScreenshot(`density-${density}-${id}.png`);
      expect(await axe(page)).toEqual([]);
      const heights = await page.evaluate(() => {
        const found: number[] = [];
        const walk = (root: Document | ShadowRoot) => {
          for (const el of root.querySelectorAll('*')) {
            if (el.matches('button, [role="switch"], [role="tab"]'))
              found.push(el.getBoundingClientRect().height);
            if (el.shadowRoot) walk(el.shadowRoot);
          }
        };
        walk(document);
        return found.filter((h) => h > 0);
      });
      expect(Math.min(...heights, 24)).toBeGreaterThanOrEqual(24);
    });
  }
}

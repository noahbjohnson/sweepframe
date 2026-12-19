import { expect, test } from '@playwright/test';

// Every era, layout and width the frame page offers. Widths cover the full frame,
// a mid width just above the collapse point and the 320px reflow floor.
const eras = ['late', 'early'];
const layouts = ['single', 'split'];
const widths = [1000, 600, 320];

for (const era of eras) {
  for (const layout of layouts) {
    for (const width of widths) {
      test(`frame ${era} ${layout} ${width}`, async ({ page }) => {
        await page.setViewportSize({ width: Math.max(width + 64, 480), height: 760 });
        await page.goto(`/frame.html?era=${era}&layout=${layout}&width=${width}`);
        await page.evaluate(() => document.fonts.ready);
        const target = page.locator(layout === 'split' ? '#split' : '#frame');
        await expect(target).toHaveScreenshot(`frame-${era}-${layout}-${width}.png`);
      });
    }
  }
}

test('frame never scrolls sideways at 320px', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 760 });
  await page.goto('/frame.html?width=320');
  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
  );
  expect(overflow).toBeLessThanOrEqual(0);
});

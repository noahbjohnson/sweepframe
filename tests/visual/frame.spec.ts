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
  // WCAG 1.4.10: at a 320px viewport the frame fits and nothing inside it overflows.
  // Measured on the frame itself, so the demo toolbar around it doesn't count.
  await page.setViewportSize({ width: 320, height: 760 });
  for (const layout of ['single', 'split']) {
    await page.goto(`/frame.html?layout=${layout}&width=320`);
    const target = layout === 'split' ? '#split' : '#frame';
    const { overflow, right } = await page.evaluate((selector) => {
      const el = document.querySelector(selector) as HTMLElement;
      const inner = [...el.querySelectorAll<HTMLElement>('*')].reduce(
        (max, child) => Math.max(max, child.scrollWidth - child.clientWidth),
        el.scrollWidth - el.clientWidth,
      );
      return { overflow: inner, right: el.getBoundingClientRect().right };
    }, target);
    expect(overflow, `${layout} content overflows`).toBeLessThanOrEqual(0);
    expect(right, `${layout} frame extends past the viewport`).toBeLessThanOrEqual(320);
  }
});

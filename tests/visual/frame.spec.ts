import { expect, test } from '@playwright/test';

// Every frame, layout and width the frame page offers. Widths cover the full frame,
// a mid width just above the collapse point and the 320px reflow floor.
const frames = ['standard', 'narrow'];
const layouts = ['single', 'split'];
const widths = [1000, 600, 320];

for (const frame of frames) {
  for (const layout of layouts) {
    for (const width of widths) {
      test(`frame ${frame} ${layout} ${width}`, async ({ page }) => {
        await page.setViewportSize({ width: Math.max(width + 64, 480), height: 760 });
        await page.goto(`/frame.html?frame=${frame}&layout=${layout}&width=${width}`);
        await page.evaluate(() => document.fonts.ready);
        const target = page.locator(layout === 'split' ? '#split' : '#frame');
        await expect(target).toHaveScreenshot(`frame-${frame}-${layout}-${width}.png`);
      });
    }
  }
}

test('frame never scrolls sideways at 320px', async ({ page }) => {
  // WCAG 1.4.10: at a 320px viewport the page does not scroll sideways because of the frame.
  // The demo toolbar is hidden so only the frame is measured.
  await page.setViewportSize({ width: 320, height: 760 });
  for (const layout of ['single', 'split']) {
    await page.goto(`/frame.html?layout=${layout}&width=320`);
    await page.addStyleTag({ content: '.demo-toolbar { display: none; }' });
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
    );
    expect(overflow, `${layout} layout scrolls sideways`).toBeLessThanOrEqual(0);
  }
});

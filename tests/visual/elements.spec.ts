import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

test.describe('sf-frame and sf-button', () => {
  test.beforeEach(async ({ page }) => {
    await page.setViewportSize({ width: 1064, height: 760 });
  });

  for (const frame of ['standard', 'narrow']) {
    test(`elements ${frame} screenshot`, async ({ page }) => {
      await page.goto(`/elements.html?frame=${frame}&width=1000`);
      await page.evaluate(() => document.fonts.ready);
      await expect(page.locator('#frame')).toHaveScreenshot(`elements-${frame}-1000.png`);
    });
  }

  test('elements collapsed screenshot', async ({ page }) => {
    await page.setViewportSize({ width: 480, height: 760 });
    await page.goto('/elements.html?width=320');
    await page.evaluate(() => document.fonts.ready);
    await expect(page.locator('#frame')).toHaveScreenshot('elements-standard-320.png');
  });

  test('frame attribute switches geometry', async ({ page }) => {
    await page.goto('/elements.html?frame=standard');
    const sidebar = (value: string) =>
      page.evaluate(async (e) => {
        const frame = document.getElementById('frame') as HTMLElement & {
          frame: string;
          updateComplete: Promise<boolean>;
        };
        frame.frame = e;
        await frame.updateComplete;
        const nav = frame.shadowRoot ? frame.shadowRoot.querySelector('.sf-frame__sidebar') : null;
        return nav ? nav.getBoundingClientRect().width : 0;
      }, value);
    const standard = await sidebar('standard');
    const narrow = await sidebar('narrow');
    expect(standard).toBeGreaterThan(narrow * 1.5);
    await expect(page.locator('#frame')).toHaveAttribute('data-sf-frame', 'narrow');
  });

  test('submit button submits its form, reset resets it', async ({ page }) => {
    await page.goto('/elements.html');
    await page.getByLabel('Callsign').fill('Picard');
    await page.getByRole('button', { name: 'Engage' }).click();
    await expect(page.locator('#result')).toHaveText('Submitted: Picard');
    await page.getByRole('button', { name: 'Reset' }).click();
    await expect(page.getByLabel('Callsign')).toHaveValue('');
    await expect(page.locator('#result')).toHaveText('Reset');
  });

  test('submit respects form validation', async ({ page }) => {
    await page.goto('/elements.html');
    await page.getByRole('button', { name: 'Engage' }).click();
    await expect(page.locator('#result')).toHaveText('');
  });

  test('keyboard reaches every enabled button and activates with Enter and Space', async ({
    page,
  }) => {
    await page.goto('/elements.html');
    await page.getByLabel('Callsign').fill('Riker');
    await page.getByLabel('Callsign').focus();
    await page.keyboard.press('Tab');
    await expect(page.getByRole('button', { name: 'Engage' })).toBeFocused();
    await page.keyboard.press('Enter');
    await expect(page.locator('#result')).toHaveText('Submitted: Riker');
    await page.keyboard.press('Tab');
    await expect(page.getByRole('button', { name: 'Reset' })).toBeFocused();
    await page.keyboard.press('Space');
    await expect(page.locator('#result')).toHaveText('Reset');
    // Disabled buttons are skipped.
    await page.keyboard.press('Tab');
    await page.keyboard.press('Tab');
    await page.keyboard.press('Tab');
    await expect(page.getByRole('button', { name: 'Offline' })).not.toBeFocused();
  });

  test('buttons meet the 24px target size', async ({ page }) => {
    await page.goto('/elements.html');
    for (const button of await page.getByRole('button').all()) {
      const box = await button.boundingBox();
      expect(box?.height).toBeGreaterThanOrEqual(24);
      expect(box?.width).toBeGreaterThanOrEqual(24);
    }
  });

  test('has no axe violations at WCAG 2.2 AA', async ({ page }) => {
    await page.goto('/elements.html');
    const results = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
      .analyze();
    expect(results.violations).toEqual([]);
  });
});

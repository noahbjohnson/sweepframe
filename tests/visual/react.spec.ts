import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

// The React wrappers in a real React app: props reach the elements, events reach React.
test.describe('@sweepframe/react', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/react.html');
    await page.locator('sf-toggle:defined').waitFor();
  });

  test('a toggle reports changes through onChange and follows its prop', async ({ page }) => {
    await expect(page.locator('#shields')).toHaveText('Shields down');
    await page.getByRole('switch', { name: 'Shields' }).click();
    await expect(page.locator('#shields')).toHaveText('Shields up');
    await expect(page.getByRole('switch', { name: 'Shields' })).toBeChecked();
  });

  test('tabs report sf-change with its detail, and follow the selected prop', async ({ page }) => {
    await page.getByRole('tab', { name: 'Sensors' }).click();
    await expect(page.locator('#tab')).toHaveText('Tab 1');
    await page.reload();
    await page.locator('sf-tabs:defined').waitFor();
    await page.getByRole('button', { name: 'Go to sensors' }).click();
    await expect(page.getByRole('tab', { name: 'Sensors' })).toHaveAttribute(
      'aria-selected',
      'true',
    );
    await expect(page.getByRole('tabpanel')).toHaveText('Twelve sensors active');
  });

  test('props are set as element properties', async ({ page }) => {
    const readout = page.locator('sf-readout');
    expect(await readout.evaluate((el: HTMLElement & { digits: number }) => el.digits)).toBe(4);
    await page.getByRole('button', { name: 'Increase' }).click();
    await expect
      .poll(() => readout.evaluate((el: HTMLElement & { value: string }) => el.value))
      .toBe('48');
  });

  test('a panel reports toggle', async ({ page }) => {
    await page.getByRole('button', { name: 'Status' }).click();
    await expect(page.locator('#panel')).toHaveText('Panel closed');
  });

  test('has no axe violations at WCAG 2.2 AA', async ({ page }) => {
    const results = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
      .analyze();
    expect(results.violations).toEqual([]);
  });
});

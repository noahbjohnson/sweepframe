import { expect, type Page, test } from '@playwright/test';

// Behaviour of the interactive elements, exercised on their Storybook stories.
const story = (page: Page, id: string) =>
  page
    .goto(`http://localhost:4174/iframe.html?id=${id}&viewMode=story`)
    .then(() => page.locator('#storybook-root').waitFor());

test.describe('sf-button-group', () => {
  test('one tab stop, arrows move, disabled skipped, Home and End jump', async ({ page }) => {
    await story(page, 'elements-sf-button-group--vertical');
    const toolbar = page.getByRole('toolbar', { name: 'Navigation' });
    await expect(toolbar).toHaveAttribute('aria-orientation', 'vertical');
    await page.keyboard.press('Tab');
    await expect(page.getByRole('button', { name: 'Scan' })).toBeFocused();
    await page.keyboard.press('ArrowDown');
    await expect(page.getByRole('button', { name: 'Route' })).toBeFocused();
    await page.keyboard.press('ArrowDown');
    await page.keyboard.press('ArrowDown');
    await expect(page.getByRole('button', { name: 'Hold' })).toBeFocused();
    await page.keyboard.press('ArrowDown');
    await expect(page.getByRole('button', { name: 'Scan' })).toBeFocused();
    await page.keyboard.press('End');
    await expect(page.getByRole('button', { name: 'Hold' })).toBeFocused();
    await page.keyboard.press('Home');
    await expect(page.getByRole('button', { name: 'Scan' })).toBeFocused();
    // Tab leaves the group instead of visiting every button.
    await page.keyboard.press('Tab');
    await expect(page.getByRole('button', { name: 'Route' })).not.toBeFocused();
    await expect(page.getByRole('button', { name: 'Scan' })).not.toBeFocused();
  });

  test('horizontal groups use left and right', async ({ page }) => {
    await story(page, 'elements-sf-button-group--horizontal');
    await page.keyboard.press('Tab');
    await page.keyboard.press('ArrowRight');
    await expect(page.getByRole('button', { name: 'Assisted' })).toBeFocused();
    await page.keyboard.press('ArrowLeft');
    await expect(page.getByRole('button', { name: 'Manual' })).toBeFocused();
  });
});

test.describe('sf-tabs', () => {
  test('roles, selection and keyboard follow the tabs pattern', async ({ page }) => {
    await story(page, 'elements-sf-tabs--vertical');
    const tabs = page.getByRole('tab');
    await expect(tabs).toHaveCount(3);
    await expect(page.getByRole('tab', { name: 'Systems' })).toHaveAttribute(
      'aria-selected',
      'true',
    );
    await expect(page.getByRole('tabpanel')).toHaveText('All systems nominal');

    await page.keyboard.press('Tab');
    await expect(page.getByRole('tab', { name: 'Systems' })).toBeFocused();
    await page.keyboard.press('ArrowDown');
    await expect(page.getByRole('tab', { name: 'Sensors' })).toBeFocused();
    await expect(page.getByRole('tab', { name: 'Sensors' })).toHaveAttribute(
      'aria-selected',
      'true',
    );
    await expect(page.getByRole('tabpanel')).toHaveText('Twelve sensors active');
    await page.keyboard.press('End');
    await expect(page.getByRole('tabpanel')).toHaveText('No new entries');
    await page.keyboard.press('ArrowDown');
    await expect(page.getByRole('tab', { name: 'Systems' })).toHaveAttribute(
      'aria-selected',
      'true',
    );

    const panelId = await page.getByRole('tabpanel').getAttribute('id');
    await expect(page.getByRole('tab', { name: 'Systems' })).toHaveAttribute(
      'aria-controls',
      panelId ?? '',
    );
    // Only the selected tab is in the tab order.
    await expect(page.getByRole('tab', { name: 'Logs' })).toHaveAttribute('tabindex', '-1');
  });

  test('clicking selects and fires sf-change', async ({ page }) => {
    await story(page, 'elements-sf-tabs--horizontal');
    await expect(page.getByRole('tab', { name: 'Detail' })).toHaveAttribute(
      'aria-selected',
      'true',
    );
    const change = page.evaluate(
      () =>
        new Promise<number>((resolve) =>
          document
            .querySelector('sf-tabs')
            ?.addEventListener('sf-change', (e) =>
              resolve((e as CustomEvent<{ index: number }>).detail.index),
            ),
        ),
    );
    await page.getByRole('tab', { name: 'History' }).click();
    expect(await change).toBe(2);
    await expect(page.getByRole('tabpanel')).toHaveText('History');
  });
});

test.describe('sf-toggle', () => {
  test('is a switch that flips with click and Space', async ({ page }) => {
    await story(page, 'elements-sf-toggle--states');
    const shields = page.getByRole('switch', { name: 'Shields' });
    await expect(shields).toHaveAttribute('aria-checked', 'false');
    await shields.click();
    await expect(shields).toHaveAttribute('aria-checked', 'true');
    await page.keyboard.press('Space');
    await expect(shields).toHaveAttribute('aria-checked', 'false');
    await expect(page.getByRole('switch', { name: 'Cloak' })).toBeDisabled();
  });

  test('submits its value only when on, and resets to its default', async ({ page }) => {
    await story(page, 'elements-sf-toggle--in-a-form');
    const apply = page.getByRole('button', { name: 'Apply' });
    await apply.click();
    await expect(page.locator('form p')).toHaveText('Lights: none');
    await page.getByRole('switch', { name: 'Lights' }).click();
    await apply.click();
    await expect(page.locator('form p')).toHaveText('Lights: dimmed');
    await page.evaluate(() => document.querySelector('form')?.reset());
    await expect(page.getByRole('switch', { name: 'Lights' })).toHaveAttribute(
      'aria-checked',
      'false',
    );
  });
});

test.describe('sf-panel', () => {
  test('is a labelled region', async ({ page }) => {
    await story(page, 'elements-sf-panel--default');
    await expect(page.getByRole('region', { name: 'Helm' })).toBeVisible();
  });

  test('collapsible heading is a disclosure button', async ({ page }) => {
    await story(page, 'elements-sf-panel--collapsible');
    const heading = page.getByRole('button', { name: 'Helm' });
    await expect(heading).toHaveAttribute('aria-expanded', 'true');
    await expect(page.getByRole('button', { name: 'Engage' })).toBeVisible();
    await heading.click();
    await expect(heading).toHaveAttribute('aria-expanded', 'false');
    await expect(page.getByRole('button', { name: 'Engage' })).toBeHidden();
    await heading.press('Enter');
    await expect(page.getByRole('button', { name: 'Engage' })).toBeVisible();
  });
});

test.describe('sf-readout', () => {
  test('pads digits', async ({ page }) => {
    await story(page, 'elements-sf-readout--values');
    await expect(page.locator('sf-readout').nth(1)).toContainText('0007');
  });

  test('counts up to the new value and announces only the final value', async ({ page }) => {
    await story(page, 'elements-sf-readout--count-up');
    await page.getByRole('button', { name: 'Increase' }).click();
    await expect(page.getByRole('status')).toHaveText('1298 Warp field');
    await expect(page.locator('#counter')).toContainText('1298');
  });

  test('skips the count under reduced motion', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await story(page, 'elements-sf-readout--count-up');
    await page.getByRole('button', { name: 'Increase' }).click();
    const shown = await page
      .locator('#counter')
      .evaluate((el) => el.shadowRoot?.querySelector('[part="value"]')?.textContent);
    expect(shown).toBe('1298');
  });
});

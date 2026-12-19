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

test.describe('sf-alert', () => {
  test('red and blue alerts are assertive, yellow is a polite status', async ({ page }) => {
    await story(page, 'elements-sf-alert--levels');
    await expect(page.getByRole('alert')).toHaveCount(3);
    await expect(page.getByRole('alert').nth(0)).toHaveText('Red alert');
    await expect(page.getByRole('alert').nth(1)).toHaveText('Blue alert');
    // A custom label goes in the slot.
    // A custom label goes in the slot and replaces the default.
    const slotted = await page.evaluate(() => {
      const slot = document.querySelectorAll('sf-alert')[3].shadowRoot?.querySelector('slot');
      return slot
        ?.assignedNodes()
        .map((n) => n.textContent)
        .join('');
    });
    expect(slotted).toBe('Intruder alert');
    await expect(page.getByRole('status')).toHaveText('Yellow alert');
  });

  test('pulse stops within five seconds and is off under reduced motion', async ({ page }) => {
    await story(page, 'elements-sf-alert--pulse');
    const timing = () =>
      page.evaluate(() => {
        const cap = document
          .querySelector('sf-alert')
          ?.shadowRoot?.querySelector('.sf-alert__cap') as HTMLElement;
        return cap.getAnimations().map((a) => {
          const t = a.effect?.getComputedTiming();
          return Number(t?.duration) * Number(t?.iterations);
        });
      });
    const durations = await timing();
    expect(durations.length).toBe(1);
    expect(durations[0]).toBeLessThanOrEqual(5000);
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await story(page, 'elements-sf-alert--pulse');
    expect(await timing()).toEqual([]);
  });

  test('alert frames recolor the components inside them', async ({ page }) => {
    await story(page, 'elements-sf-alert--alert-frames');
    const primary = await page.evaluate(() =>
      [...document.querySelectorAll('[data-sf-alert-frame]')].map((el) =>
        getComputedStyle(el).getPropertyValue('--sf-color-primary').trim(),
      ),
    );
    // The CSS build may shorten hex colors; compare the long form.
    const long = (hex: string) =>
      hex.length === 4 ? `#${[...hex.slice(1)].map((c) => c + c).join('')}` : hex;
    expect(primary.map(long)).toEqual(['#ff6655', '#5c9dff']);
  });
});

test.describe('sf-data-cascade', () => {
  const cells = (page: Page) =>
    page.evaluate(() =>
      [
        ...(document.querySelector('sf-data-cascade')?.shadowRoot?.querySelectorAll('span') ?? []),
      ].map((s) => s.textContent),
    );

  test('is hidden from assistive technology and draws its grid', async ({ page }) => {
    await story(page, 'elements-sf-data-cascade--cascade');
    const cascade = page.locator('sf-data-cascade');
    await expect(cascade).toHaveAttribute('aria-hidden', 'true');
    expect((await cells(page)).length).toBe(80);
  });

  test('changes, then holds still after five seconds', async ({ page }) => {
    await story(page, 'elements-sf-data-cascade--cascade');
    const first = await cells(page);
    await page.waitForTimeout(1000);
    expect(await cells(page)).not.toEqual(first);
    await page.waitForTimeout(4500);
    const settled = await cells(page);
    await page.waitForTimeout(800);
    expect(await cells(page)).toEqual(settled);
  });

  test('never changes under reduced motion', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await story(page, 'elements-sf-data-cascade--cascade');
    const first = await cells(page);
    await page.waitForTimeout(1000);
    expect(await cells(page)).toEqual(first);
  });

  test('pause stops a continuous cascade', async ({ page }) => {
    await story(page, 'elements-sf-data-cascade--continuous');
    await page.getByRole('switch', { name: 'Pause' }).click();
    const paused = await cells(page);
    await page.waitForTimeout(800);
    expect(await cells(page)).toEqual(paused);
  });
});

test.describe('sf-frame fill', () => {
  test('keeps its height and scrolls the content, which the keyboard can reach', async ({
    page,
  }) => {
    await story(page, 'elements-sf-frame--fill');
    const sizes = await page.evaluate(() => {
      const frame = document.querySelector('sf-frame') as HTMLElement;
      const content = frame.shadowRoot?.querySelector('.sf-frame__content') as HTMLElement;
      return {
        frame: frame.getBoundingClientRect().height,
        host: Number.parseFloat(getComputedStyle(frame).blockSize),
        scrolls: content.scrollHeight > content.clientHeight,
        tabindex: content.getAttribute('tabindex'),
      };
    });
    expect(sizes.frame).toBe(sizes.host);
    expect(sizes.scrolls).toBe(true);
    expect(sizes.tabindex).toBe('0');
  });

  test('a frame without fill grows with its content and adds no tab stop', async ({ page }) => {
    await story(page, 'elements-sf-frame--default');
    const tabindex = await page.evaluate(() =>
      document
        .querySelector('sf-frame')
        ?.shadowRoot?.querySelector('.sf-frame__content')
        ?.getAttribute('tabindex'),
    );
    expect(tabindex).toBeNull();
  });
});

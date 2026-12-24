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

test.describe('sf-frame collapsible', () => {
  test('collapses to its navigation, which stays usable', async ({ page }) => {
    await page.setViewportSize({ width: 1100, height: 700 });
    await story(page, 'elements-sf-frame--collapsible');
    const frame = page.locator('sf-frame');
    const toggle = page.getByRole('button', { name: 'Sweepframe' });
    const link = page.getByRole('link', { name: 'Sensors' });
    const content = page.getByRole('link', { name: 'a link' });
    const height = async () => (await frame.boundingBox())?.height ?? 0;
    await expect(toggle).toHaveAttribute('aria-expanded', 'true');
    await expect(content).toBeVisible();
    const open = await height();

    await toggle.click();
    await expect(toggle).toHaveAttribute('aria-expanded', 'false');
    await expect(toggle).toBeFocused();
    await expect(content).toBeHidden();
    // Shorter, even though the page gave the frame a minimum height.
    expect(await height()).toBeLessThan(open / 2);
    await link.click();
    expect(new URL(page.url()).hash).toBe('#sensors');

    await toggle.press('Enter');
    await expect(content).toBeVisible();
    expect(await height()).toBe(open);
  });

  test('fires toggle for the user, not for a change from script', async ({ page }) => {
    await story(page, 'elements-sf-frame--collapsible');
    const frame = page.locator('sf-frame');
    await frame.evaluate((el) => {
      const target = el as HTMLElement & { collapsed: boolean };
      target.addEventListener('toggle', () => {
        target.dataset.log = `${target.dataset.log ?? ''}${target.collapsed} `;
      });
      target.collapsed = true;
    });
    const toggle = page.getByRole('button', { name: 'Sweepframe' });
    await expect(toggle).toHaveAttribute('aria-expanded', 'false');
    await expect(frame).not.toHaveAttribute('data-log');
    await toggle.click();
    await expect(frame).toHaveAttribute('data-log', 'false ');
  });

  test('keeps every link inside the frame when the row has to wrap', async ({ page }) => {
    await page.setViewportSize({ width: 700, height: 700 });
    await story(page, 'elements-sf-frame--collapsed-to-nav');
    const outside = await page.locator('sf-frame').evaluate((frame) => {
      for (let i = 0; i < 6; i++) {
        const link = document.createElement('a');
        link.slot = 'nav';
        link.className = 'sf-block';
        link.href = '#extra';
        link.textContent = `Extra ${i}`;
        frame.append(link);
      }
      const root = frame.shadowRoot as ShadowRoot;
      const box = (selector: string) =>
        (root.querySelector(selector) as Element).getBoundingClientRect();
      const top = box('.sf-frame__header').bottom;
      const bottom = box('.sf-frame__footer').top;
      const end = frame.getBoundingClientRect().right;
      return [...frame.querySelectorAll('a[slot="nav"]')].filter((link) => {
        const rect = link.getBoundingClientRect();
        return rect.top < top || rect.bottom > bottom || rect.right > end;
      }).length;
    });
    expect(outside).toBe(0);
  });

  test('has its button in the title, which stays a heading, and only links on the arm', async ({
    page,
  }) => {
    for (const width of [1100, 390]) {
      await page.setViewportSize({ width, height: 700 });
      await story(page, 'elements-sf-frame--collapsible');
      const heading = page.locator('sf-frame .sf-bar__title');
      await expect(heading).toHaveRole('heading');
      await expect(heading).toHaveAttribute('aria-level', '1');
      await expect(heading.getByRole('button', { name: 'Sweepframe' })).toBeVisible();
      // The slotted heading is hidden from assistive technology, so there is one, not two.
      // Role locators do not follow aria-hidden through a slot, so look at the markup.
      await expect(heading.locator('[aria-hidden="true"] > slot[name="title"]')).toHaveCount(1);
      const inside = await page.locator('sf-frame').evaluate((frame) => {
        const root = frame.shadowRoot as ShadowRoot;
        const box = (selector: string) =>
          (root.querySelector(selector) as Element).getBoundingClientRect();
        const bar = box('.sf-frame__header');
        const button = box('[part="toggle"]');
        return {
          centered: Math.abs(bar.top + bar.bottom - button.top - button.bottom) < 1,
          tall: button.height >= 24,
          onArm: root.querySelectorAll('.sf-frame__sidebar button').length,
        };
      });
      expect(inside, `${width}px`).toEqual({ centered: true, tall: true, onArm: 0 });
    }
  });

  test('keeps the button named after a title that changes', async ({ page }) => {
    await story(page, 'elements-sf-frame--collapsible');
    await page.locator('sf-frame h1').evaluate((title) => {
      title.textContent = 'Archive';
    });
    await expect(page.getByRole('button', { name: 'Archive' })).toBeVisible();
  });

  test('without a title has no button, and collapses from script only', async ({ page }) => {
    await story(page, 'elements-sf-frame--collapsible');
    const frame = page.locator('sf-frame');
    await frame.evaluate((el) => el.querySelector('[slot="title"]')?.remove());
    await expect(frame.getByRole('button')).toHaveCount(0);
    await frame.evaluate((el) => {
      (el as HTMLElement & { collapsed: boolean }).collapsed = true;
    });
    await expect(page.getByRole('link', { name: 'a link' })).toBeHidden();
    await expect(page.getByRole('link', { name: 'Sensors' })).toBeVisible();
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

  test('pulse loops slowly, pauses on request and is off under reduced motion', async ({
    page,
  }) => {
    await story(page, 'elements-sf-alert--pulse');
    const timing = () =>
      page.evaluate(() => {
        const cap = document
          .querySelector('sf-alert')
          ?.shadowRoot?.querySelector('.sf-alert__cap') as HTMLElement;
        return cap.getAnimations().map((a) => {
          const t = a.effect?.getComputedTiming();
          return [Number(t?.duration), t?.iterations, a.playState];
        });
      });
    // One dip per cycle of at least a second: far below three flashes a second.
    const [[duration, iterations, state]] = await timing();
    expect(duration).toBeGreaterThanOrEqual(1000);
    expect(iterations).toBe(Number.POSITIVE_INFINITY);
    expect(state).toBe('running');
    await page.evaluate(() => document.body.setAttribute('data-sf-motion', 'paused'));
    expect((await timing())[0]?.[2]).toBe('paused');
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

  test('keeps changing, and holds still inside a paused region', async ({ page }) => {
    await story(page, 'elements-sf-data-cascade--cascade');
    await page.waitForTimeout(5600);
    const late = await cells(page);
    await page.waitForTimeout(1200);
    expect(await cells(page)).not.toEqual(late);
    await page.evaluate(() => document.body.setAttribute('data-sf-motion', 'paused'));
    await page.waitForTimeout(300);
    const held = await cells(page);
    await page.waitForTimeout(1000);
    expect(await cells(page)).toEqual(held);
  });

  test('with settle, changes and then holds still after five seconds', async ({ page }) => {
    await story(page, 'elements-sf-data-cascade--settle');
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

  test('pause stops the cascade', async ({ page }) => {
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

test.describe('sf-meter', () => {
  test('is a meter with its label, range and value text', async ({ page }) => {
    await story(page, 'elements-sf-meter--ranges');
    const core = page.getByRole('meter', { name: 'Core' });
    await expect(core).toHaveAttribute('aria-valuenow', '2400');
    await expect(core).toHaveAttribute('aria-valuemax', '4000');
    await expect(core).toHaveAttribute('aria-valuetext', '2400 K');
    // The bar's length follows the value: 2400 of 4000 is 60% of the track.
    const fraction = await page.evaluate(() => {
      const root = document.querySelector('sf-meter')?.shadowRoot;
      const track = root?.querySelector('.sf-meter__track')?.getBoundingClientRect().width ?? 1;
      return (root?.querySelector('.sf-meter__fill')?.getBoundingClientRect().width ?? 0) / track;
    });
    expect(fraction).toBeCloseTo(0.6, 1);
  });

  test('clamps a value outside its range and shows the number as text', async ({ page }) => {
    await story(page, 'elements-sf-meter--single');
    const meter = page.locator('sf-meter');
    await meter.evaluate((el: HTMLElement & { value: number }) => {
      el.value = 250;
    });
    await expect(page.getByRole('meter')).toHaveAttribute('aria-valuenow', '100');
    expect(
      await meter.evaluate((el) => el.shadowRoot?.querySelector('.sf-meter__value')?.textContent),
    ).toBe('64%');
  });
});

test.describe('sf-plot', () => {
  test('is a list of its points, each with label and coordinates', async ({ page }) => {
    await story(page, 'elements-sf-plot--chart');
    await expect(page.getByRole('list', { name: 'Local chart' })).toBeVisible();
    await expect(page.getByRole('listitem')).toHaveCount(5);
    const text = await page.evaluate(() => {
      const point = document.querySelector('sf-plot-point') as HTMLElement;
      return `${point.textContent?.trim()}${point.shadowRoot?.querySelector('.sf-visually-hidden')?.textContent}`;
    });
    expect(text).toBe('Home, at 22, 78');
  });

  test('places points by their coordinates within the ranges', async ({ page }) => {
    await story(page, 'elements-sf-plot--ranges');
    const position = await page.evaluate(() => {
      const plot = document
        .querySelector('sf-plot')
        ?.shadowRoot?.querySelector('.sf-plot') as HTMLElement;
      const box = plot.getBoundingClientRect();
      const marker = document
        .querySelectorAll('sf-plot-point')[1]
        .shadowRoot?.querySelector('.sf-plot__marker')
        ?.getBoundingClientRect() as DOMRect;
      return {
        x: (marker.x + marker.width / 2 - box.x) / box.width,
        y: (box.bottom - (marker.y + marker.height / 2)) / box.height,
      };
    });
    // The second point is at x 0 of -10 to 10 and y 0.5 of 0 to 1: the center.
    expect(position.x).toBeCloseTo(0.5, 1);
    expect(position.y).toBeCloseTo(0.5, 1);
  });
});

test.describe('sf-viewport', () => {
  test('is a figure named by its caption, and the grid is hidden from assistive technology', async ({
    page,
  }) => {
    await story(page, 'elements-sf-viewport--grid');
    await expect(page.getByRole('figure', { name: 'Survey log · Grid reference' })).toBeVisible();
    const hidden = await page.evaluate(() =>
      [
        ...(document
          .querySelector('sf-viewport')
          ?.shadowRoot?.querySelectorAll('.sf-viewport__grid, .sf-viewport__axis') ?? []),
      ].map((el) => el.getAttribute('aria-hidden')),
    );
    expect(hidden).toEqual(['true', 'true', 'true']);
  });
});

test.describe('sf-dpad', () => {
  test('is a named group of four named buttons, plus a center when labelled', async ({ page }) => {
    await story(page, 'elements-sf-dpad--with-center');
    const pad = page.getByRole('group', { name: 'Heading' });
    for (const name of ['Up', 'Down', 'Left', 'Right', 'Hold position']) {
      await expect(pad.getByRole('button', { name, exact: true })).toBeVisible();
    }
    await expect(page.getByRole('group', { name: 'Zoom' }).getByRole('button')).toHaveCount(4);
    await expect(
      page.getByRole('group', { name: 'Locked' }).getByRole('button').first(),
    ).toBeDisabled();
  });

  test('clicks and arrow keys move, and the center key resets', async ({ page }) => {
    await story(page, 'elements-sf-dpad--steering');
    const position = () =>
      page.evaluate(() => {
        const point = document.getElementById('craft') as HTMLElement & { x: number; y: number };
        return [point.x, point.y];
      });
    const pad = page.getByRole('group', { name: 'Steer' });
    await pad.getByRole('button', { name: 'Right' }).click();
    expect(await position()).toEqual([55, 50]);
    // With focus on any key, the arrow keys press the matching direction.
    await page.keyboard.press('ArrowUp');
    await page.keyboard.press('ArrowUp');
    await page.keyboard.press('ArrowLeft');
    expect(await position()).toEqual([50, 60]);
    await pad.getByRole('button', { name: 'Return to center' }).click();
    expect(await position()).toEqual([50, 50]);
    await expect(page.locator('#position')).toHaveAttribute('value', '50 50');
  });

  test('the cross of keys is centered on the disc, at every density and size', async ({ page }) => {
    for (const density of ['standard', 'compact', 'comfortable']) {
      await page.goto(
        `http://localhost:4174/iframe.html?id=elements-sf-dpad--with-center&viewMode=story&globals=density:${density}`,
      );
      await page.locator('sf-dpad:defined').first().waitFor();
      const offsets = await page.evaluate(() =>
        [...document.querySelectorAll('sf-dpad')].map((pad) => {
          const disc = pad.shadowRoot
            ?.querySelector('.sf-dpad')
            ?.getBoundingClientRect() as DOMRect;
          const keys = [...(pad.shadowRoot?.querySelectorAll('button') ?? [])].map((key) =>
            key.getBoundingClientRect(),
          );
          const middle = (low: number[], high: number[]) =>
            (Math.min(...low) + Math.max(...high)) / 2;
          return [
            middle(
              keys.map((k) => k.left),
              keys.map((k) => k.right),
            ) -
              (disc.left + disc.width / 2),
            middle(
              keys.map((k) => k.top),
              keys.map((k) => k.bottom),
            ) -
              (disc.top + disc.height / 2),
            disc.width,
          ];
        }),
      );
      for (const [dx, dy] of offsets) {
        expect(Math.abs(dx), `${density} horizontal offset`).toBeLessThan(0.6);
        expect(Math.abs(dy), `${density} vertical offset`).toBeLessThan(0.6);
      }
      // The second pad in the story asks for its own size through --sf-dpad-size.
      expect(offsets[1][2]).toBeCloseTo(112, 0);
    }
  });

  test('keys meet the 24px target size', async ({ page }) => {
    await story(page, 'elements-sf-dpad--with-center');
    const sizes = await page.evaluate(() =>
      [...document.querySelectorAll('sf-dpad')].flatMap((pad) =>
        [...(pad.shadowRoot?.querySelectorAll('button') ?? [])].map((b) => {
          const box = b.getBoundingClientRect();
          return Math.min(box.width, box.height);
        }),
      ),
    );
    expect(Math.min(...sizes)).toBeGreaterThanOrEqual(24);
  });
});

test.describe('sf-quad', () => {
  test('is a named group, and the four elbows sweep toward the center', async ({ page }) => {
    await story(page, 'elements-sf-quad--default');
    await expect(page.getByRole('group', { name: 'Sample comparison' })).toBeVisible();
    const layout = await page.evaluate(() => {
      const root = document.querySelector('sf-quad')?.shadowRoot as ShadowRoot;
      const grid = root.querySelector('.sf-quad__grid')?.getBoundingClientRect() as DOMRect;
      const center = { x: grid.x + grid.width / 2, y: grid.y + grid.height / 2 };
      return [...root.querySelectorAll('.sf-quadrant')].map((quadrant) => {
        const elbow = quadrant
          .querySelector('.sf-quadrant__elbow')
          ?.getBoundingClientRect() as DOMRect;
        const content = quadrant
          .querySelector('.sf-quadrant__content')
          ?.getBoundingClientRect() as DOMRect;
        const arm = quadrant.querySelector('.sf-quadrant__arm')?.getBoundingClientRect() as DOMRect;
        const mid = (box: DOMRect) => ({ x: box.x + box.width / 2, y: box.y + box.height / 2 });
        // The arm is nearer the center line than the content, and the elbow nearer the
        // center row than the content.
        return (
          Math.abs(mid(arm).x - center.x) < Math.abs(mid(content).x - center.x) &&
          Math.abs(mid(elbow).y - center.y) < Math.abs(mid(content).y - center.y)
        );
      });
    });
    expect(layout).toEqual([true, true, true, true]);
  });

  test('plain keeps the four windows and drops the frames, so the windows are larger', async ({
    page,
  }) => {
    const width = async (id: string) => {
      await story(page, id);
      return page.evaluate(
        () => document.querySelector('sf-quad sf-viewport')?.getBoundingClientRect().width ?? 0,
      );
    };
    const swept = await width('elements-sf-quad--default');
    const plain = await width('elements-sf-quad--plain');
    await expect(page.locator('sf-quad sf-viewport')).toHaveCount(4);
    expect(
      await page.evaluate(
        () =>
          document.querySelector('sf-quad')?.shadowRoot?.querySelectorAll('.sf-quadrant').length,
      ),
    ).toBe(0);
    expect(plain).toBeGreaterThan(swept * 1.2);
  });

  test('stacks in one column when narrow', async ({ page }) => {
    await story(page, 'elements-sf-quad--narrow');
    const columns = await page.evaluate(() => {
      const root = document.querySelector('sf-quad')?.shadowRoot as ShadowRoot;
      return new Set(
        [...root.querySelectorAll('.sf-quadrant')].map((q) =>
          Math.round(q.getBoundingClientRect().x),
        ),
      ).size;
    });
    expect(columns).toBe(1);
  });
});

test.describe('sf-frame split', () => {
  test('puts the upper region above the main one and keeps one navigation landmark', async ({
    page,
  }) => {
    await story(page, 'elements-sf-frame--split');
    const order = await page.evaluate(() => {
      const top = (text: string) =>
        [...document.querySelectorAll('sf-frame p')]
          .find((p) => p.textContent === text)
          ?.getBoundingClientRect().top ?? 0;
      return top('Summary') < top('Main region');
    });
    expect(order).toBe(true);
    await expect(page.getByRole('navigation')).toHaveCount(1);
    await expect(page.getByRole('heading', { name: 'Archive' })).toBeVisible();
  });
});

test.describe('sf-callout', () => {
  test('puts its point at the given position and keeps the label as text', async ({ page }) => {
    await story(page, 'elements-sf-viewport--callouts');
    await expect(page.locator('sf-callout').first()).toHaveText('Section 342');
    const offsets = await page.evaluate(() => {
      const viewport = document.querySelector('sf-viewport') as HTMLElement;
      const box = viewport.shadowRoot
        ?.querySelector('.sf-viewport__window')
        ?.getBoundingClientRect() as DOMRect;
      return [...document.querySelectorAll('sf-callout')].map((callout) => {
        const el = callout as HTMLElement & { x: number; y: number };
        const leader = el.shadowRoot?.querySelector('.sf-callout__leader') as HTMLElement;
        const dot = getComputedStyle(leader, '::after');
        const rect = leader.getBoundingClientRect();
        // The dot sits at the leader's corner nearest the point.
        const px =
          dot.insetInlineStart !== 'auto' && Number.parseFloat(dot.insetInlineStart) < 0
            ? rect.left
            : rect.right;
        const py = Number.parseFloat(dot.insetBlockEnd) < 0 ? rect.bottom : rect.top;
        return [
          Math.abs((px - box.left) / box.width - el.x / 100),
          Math.abs((py - box.top) / box.height - el.y / 100),
        ];
      });
    });
    for (const [dx, dy] of offsets) {
      expect(dx).toBeLessThan(0.02);
      expect(dy).toBeLessThan(0.02);
    }
  });
});

test.describe('sf-panel heading', () => {
  test('starts clear of the inner curve, even on a panel only as wide as a narrow body', async ({
    page,
  }) => {
    for (const density of ['standard', 'compact', 'comfortable']) {
      await page.goto(
        `http://localhost:4174/iframe.html?id=elements-sf-panel--narrow&viewMode=story&globals=density:${density}`,
      );
      await page.locator('sf-panel:defined').first().waitFor();
      const clear = await page.evaluate(() =>
        [...document.querySelectorAll('sf-panel')].map((panel) => {
          const root = panel.shadowRoot as ShadowRoot;
          const side = root.querySelector('.sf-panel__side') as HTMLElement;
          const fillet = Number.parseFloat(getComputedStyle(side, '::before').inlineSize);
          const title = root.querySelector('.sf-bar__title')?.getBoundingClientRect() as DOMRect;
          return title.left - (side.getBoundingClientRect().right + fillet);
        }),
      );
      expect(clear).toHaveLength(3);
      // And no panel's rail spills past the panel's own edge.
      const spill = await page.evaluate(() =>
        [...document.querySelectorAll('sf-panel')].map((panel) => {
          const root = panel.shadowRoot as ShadowRoot;
          const cap = root
            .querySelector('.sf-panel__rail--top .sf-bar__cap')
            ?.getBoundingClientRect() as DOMRect;
          return cap.right - panel.getBoundingClientRect().right;
        }),
      );
      expect(Math.max(...spill), `${density}: rail past the panel edge`).toBeLessThanOrEqual(0.5);
      // Plain, collapsible and collapsed: each heading starts past the curve.
      expect(
        Math.min(...clear),
        `${density}: gap between the curve and the heading`,
      ).toBeGreaterThan(0);
    }
  });
});

test.describe('sf-radial', () => {
  test('is a named toolbar of named keys with one tab stop', async ({ page }) => {
    await story(page, 'elements-sf-radial--selector');
    const dial = page.getByRole('toolbar', { name: 'Bearing' });
    await expect(dial.getByRole('button')).toHaveCount(8);
    await expect(dial.getByRole('button', { name: 'Bearing 000' })).toHaveAttribute(
      'aria-pressed',
      'true',
    );
    await expect(dial.getByRole('button', { name: 'Bearing 225' })).toHaveAttribute(
      'aria-disabled',
      'true',
    );
    const stops = await page.evaluate(
      () =>
        document.querySelector('sf-radial')?.shadowRoot?.querySelectorAll('[tabindex="0"]').length,
    );
    expect(stops).toBe(1);
  });

  test('clicks and the keyboard choose a key, and a disabled key does nothing', async ({
    page,
  }) => {
    await story(page, 'elements-sf-radial--selector');
    const dial = page.getByRole('toolbar', { name: 'Bearing' });
    const readout = page.locator('#bearing');
    await dial.getByRole('button', { name: 'Bearing 090' }).click();
    await expect(readout).toHaveJSProperty('value', '090');
    await expect(dial.getByRole('button', { name: 'Bearing 090' })).toHaveAttribute(
      'aria-pressed',
      'true',
    );
    await expect(dial.getByRole('button', { name: 'Bearing 000' })).not.toHaveAttribute(
      'aria-pressed',
    );
    // Arrow keys walk the ring; Enter and Space press.
    await page.keyboard.press('ArrowRight');
    await expect(dial.getByRole('button', { name: 'Bearing 135' })).toBeFocused();
    await page.keyboard.press('Enter');
    await expect(readout).toHaveJSProperty('value', '135');
    await page.keyboard.press('End');
    await expect(dial.getByRole('button', { name: 'Bearing 315' })).toBeFocused();
    await page.keyboard.press('ArrowRight');
    await expect(dial.getByRole('button', { name: 'Bearing 000' })).toBeFocused();
    await page.keyboard.press(' ');
    await expect(readout).toHaveJSProperty('value', '000');
    await dial.getByRole('button', { name: 'Bearing 225' }).click({ force: true });
    await expect(readout).toHaveJSProperty('value', '000');
  });

  test('Up and Down move between rings, and the pad on the hub keeps its own arrows', async ({
    page,
  }) => {
    await story(page, 'elements-sf-radial--default');
    const dial = page.getByRole('toolbar', { name: 'Flight control' });
    await dial.getByRole('button', { name: '12', exact: true }).focus();
    await page.keyboard.press('ArrowUp');
    const outer = await page.evaluate(() => {
      const root = document.querySelector('sf-radial')?.shadowRoot as ShadowRoot;
      return root.activeElement?.getAttribute('aria-label');
    });
    expect(['351', '412']).toContain(outer);
    await page.keyboard.press('ArrowDown');
    await expect(dial.getByRole('button', { name: '12', exact: true })).toBeFocused();
    // The pad sits on the hub, inside the innermost ring, and is centered on the dial.
    const fit = await page.evaluate(() => {
      const dial = document.querySelector('sf-radial') as HTMLElement;
      const box = dial.getBoundingClientRect();
      const pad = (dial.querySelector('sf-dpad') as HTMLElement).getBoundingClientRect();
      return {
        dx: pad.left + pad.width / 2 - (box.left + box.width / 2),
        dy: pad.top + pad.height / 2 - (box.top + box.height / 2),
        share: pad.width / box.width,
      };
    });
    expect(Math.abs(fit.dx)).toBeLessThan(0.6);
    expect(Math.abs(fit.dy)).toBeLessThan(0.6);
    expect(fit.share).toBeLessThan(0.4);
    expect(fit.share).toBeGreaterThan(0.33);
  });

  test('every key meets the 24px target size, at every density', async ({ page }) => {
    for (const density of ['standard', 'compact', 'comfortable']) {
      for (const id of ['default', 'fanned', 'selector', 'helm']) {
        await page.goto(
          `http://localhost:4174/iframe.html?id=elements-sf-radial--${id}&viewMode=story&globals=density:${density}`,
        );
        await page.locator('sf-radial:defined').first().waitFor();
        await page.waitForTimeout(150);
        const sizes = await page.evaluate(() =>
          [...document.querySelectorAll('sf-radial')].flatMap((dial) =>
            [...(dial.shadowRoot?.querySelectorAll('[role="button"] .shape') ?? [])].map((key) => {
              const box = key.getBoundingClientRect();
              return Math.min(box.width, box.height);
            }),
          ),
        );
        expect(sizes.length).toBeGreaterThan(0);
        expect(Math.min(...sizes), `${density} ${id}`).toBeGreaterThanOrEqual(24);
      }
    }
  });

  test('fixed and blank wedges are not keys', async ({ page }) => {
    await story(page, 'elements-sf-radial--decorative');
    const dial = page.getByRole('toolbar', { name: 'Status ring' });
    await expect(dial.getByRole('button')).toHaveCount(1);
    await expect(dial.getByRole('button', { name: 'Reset' })).toBeVisible();
    const shapes = await page.evaluate(
      () => document.querySelector('sf-radial')?.shadowRoot?.querySelectorAll('.shape').length,
    );
    expect(shapes).toBe(5);
  });
});

test.describe('sf-hook', () => {
  test('a labelled hook is a named group holding its keys', async ({ page }) => {
    await story(page, 'elements-sf-hook--back-to-back');
    await expect(page.getByRole('group', { name: 'Sensor control' })).toBeVisible();
    await expect(page.getByRole('group', { name: 'Flight control' })).toBeVisible();
    // The keys are slotted, so they are counted from the host.
    await expect(page.locator('sf-hook[label="Sensor control"]').getByRole('button')).toHaveCount(
      9,
    );
    await expect(page.locator('sf-hook[label="Flight control"]').getByRole('button')).toHaveCount(
      4,
    );
  });

  test('content stays clear of the arm and the bar in every orientation and density', async ({
    page,
  }) => {
    for (const density of ['standard', 'compact', 'comfortable']) {
      for (const id of ['orientations', 'nested', 'surface']) {
        await page.goto(
          `http://localhost:4174/iframe.html?id=elements-sf-hook--${id}&viewMode=story&globals=density:${density}`,
        );
        await page.locator('sf-hook:defined').first().waitFor();
        const overlaps = await page.evaluate(() =>
          [...document.querySelectorAll('sf-hook')].flatMap((hook) => {
            const root = hook.shadowRoot as ShadowRoot;
            const box = (root.querySelector('.sf-hook') as HTMLElement).getBoundingClientRect();
            const style = getComputedStyle(root.querySelector('.sf-hook') as HTMLElement);
            const arm =
              Number.parseFloat(style.getPropertyValue('padding-inline-start')) ||
              Number.parseFloat(style.getPropertyValue('padding-inline-end'));
            const bar =
              Number.parseFloat(style.getPropertyValue('padding-block-start')) ||
              Number.parseFloat(style.getPropertyValue('padding-block-end'));
            const orientation = hook.getAttribute('orientation') ?? 'top-start';
            const inner = {
              left: orientation.endsWith('start') ? box.left + arm : box.left,
              right: orientation.endsWith('start') ? box.right : box.right - arm,
              top: orientation.startsWith('top') ? box.top + bar : box.top,
              bottom: orientation.startsWith('top') ? box.bottom : box.bottom - bar,
            };
            // Every direct child of the hook must sit inside the open region.
            return [...hook.children].map((child) => {
              const c = child.getBoundingClientRect();
              return Math.max(
                inner.left - c.left,
                c.right - inner.right,
                inner.top - c.top,
                c.bottom - inner.bottom,
              );
            });
          }),
        );
        expect(overlaps.length).toBeGreaterThan(0);
        expect(Math.max(...overlaps), `${density} ${id}`).toBeLessThanOrEqual(0.5);
      }
    }
  });

  test('keys in a key grid meet the 24px target size', async ({ page }) => {
    await story(page, 'elements-sf-hook--key-grid');
    const sizes = await page.evaluate(() =>
      [...document.querySelectorAll('.sf-key-grid sf-button')].map((button) => {
        const box = button.getBoundingClientRect();
        return Math.min(box.width, box.height);
      }),
    );
    expect(sizes).toHaveLength(9);
    expect(Math.min(...sizes)).toBeGreaterThanOrEqual(24);
  });
});

test.describe('sf-sweep', () => {
  test('is a named group whose regions never sit under the band, at every density', async ({
    page,
  }) => {
    for (const density of ['standard', 'compact', 'comfortable']) {
      for (const id of ['default', 'flipped', 'right-to-left']) {
        await page.goto(
          `http://localhost:4174/iframe.html?id=elements-sf-sweep--${id}&viewMode=story&globals=density:${density}`,
        );
        await page.locator('sf-sweep:defined').waitFor();
        const gaps = await page.evaluate(() => {
          const sweep = document.querySelector('sf-sweep') as HTMLElement;
          const root = sweep.shadowRoot as ShadowRoot;
          const box = (name: string) =>
            (root.querySelector(name) as HTMLElement).getBoundingClientRect();
          const upper = box('.sf-sweep__upper');
          const lower = box('.sf-sweep__lower');
          // The arm is the column the two elbows share.
          const arm = {
            left: Math.max(upper.left, lower.left),
            right: Math.min(upper.right, lower.right),
          };
          const bar = Number.parseFloat(
            getComputedStyle(root.querySelector('.sf-sweep') as HTMLElement).gridTemplateRows,
          );
          return [...sweep.children].map((child) => {
            const c = child.getBoundingClientRect();
            const first = !child.hasAttribute('slot');
            const besideArm = c.right <= arm.left + 0.5 || c.left >= arm.right - 0.5;
            const clearOfBar = first
              ? c.top >= upper.top + bar - 0.5
              : c.bottom <= lower.bottom - bar + 0.5;
            return besideArm && clearOfBar;
          });
        });
        expect(gaps, `${density} ${id}`).toEqual([true, true]);
      }
    }
    await story(page, 'elements-sf-sweep--default');
    await expect(page.getByRole('group', { name: 'Operations' })).toBeVisible();
  });
});

test.describe('sf-panel on the end side', () => {
  test('puts the side after the content and keeps the heading clear of the curve', async ({
    page,
  }) => {
    await story(page, 'elements-sf-panel--end-side');
    const panels = await page.evaluate(() =>
      [...document.querySelectorAll('sf-panel')].map((panel) => {
        const root = panel.shadowRoot as ShadowRoot;
        const side = (root.querySelector('.sf-panel__side') as HTMLElement).getBoundingClientRect();
        const body = (root.querySelector('.sf-panel__body') as HTMLElement).getBoundingClientRect();
        const heading = (root.querySelector('.heading') as HTMLElement).getBoundingClientRect();
        const rtl = getComputedStyle(panel).direction === 'rtl';
        const end = panel.getAttribute('side') === 'end';
        return {
          sideOnRight: side.left >= body.right - 0.5,
          expectRight: end !== rtl,
          clear: Math.min(Math.abs(heading.left - side.right), Math.abs(side.left - heading.right)),
        };
      }),
    );
    expect(panels).toHaveLength(4);
    for (const panel of panels) {
      expect(panel.sideOnRight).toBe(panel.expectRight);
      expect(panel.clear).toBeGreaterThan(8);
    }
    await expect(page.getByRole('region', { name: 'Primary access' })).toBeVisible();
  });
});

test.describe('fit and contrast guards', () => {
  test('a direction pad never draws its keys in the disc color', async ({ page }) => {
    await story(page, 'elements-sf-dpad--tones');
    const same = await page.evaluate(() =>
      [...document.querySelectorAll('sf-dpad')].map((pad) => {
        const root = pad.shadowRoot as ShadowRoot;
        const disc = getComputedStyle(
          root.querySelector('.sf-dpad') as HTMLElement,
        ).backgroundColor;
        return [...root.querySelectorAll('button')].some(
          (key) => getComputedStyle(key).backgroundColor === disc,
        );
      }),
    );
    expect(same).toEqual([false, false, false, false, false]);
  });

  test('a dial asked to be too small still fits its pad and keeps 24px rings', async ({ page }) => {
    await story(page, 'elements-sf-radial--too-small');
    await page.waitForTimeout(200);
    const fit = await page.evaluate(() => {
      const dial = document.querySelector('sf-radial') as HTMLElement;
      const pad = (dial.querySelector('sf-dpad') as HTMLElement).getBoundingClientRect();
      const center = { x: pad.left + pad.width / 2, y: pad.top + pad.height / 2 };
      const keys = [...(dial.shadowRoot?.querySelectorAll('[role="button"]') ?? [])];
      // No wedge reaches inside the pad's circle.
      const overlap = keys.some((key) => {
        const shape = key.querySelector('.shape') as SVGGeometryElement;
        const total = shape.getTotalLength();
        const matrix = shape.getScreenCTM() as DOMMatrix;
        for (let at = 0; at < total; at += 2) {
          const point = shape.getPointAtLength(at).matrixTransform(matrix);
          if (Math.hypot(point.x - center.x, point.y - center.y) < pad.width / 2 - 0.5) return true;
        }
        return false;
      });
      const sizes = keys.map((key) => {
        const box = (key.querySelector('.shape') as Element).getBoundingClientRect();
        return Math.min(box.width, box.height);
      });
      return { overlap, smallest: Math.min(...sizes), width: dial.getBoundingClientRect().width };
    });
    expect(fit.overlap).toBe(false);
    expect(fit.smallest).toBeGreaterThanOrEqual(24);
    expect(fit.width).toBeGreaterThan(128);
  });

  test('dial text sits at the center of area of its wedge, and a pill on the hub is centered', async ({
    page,
  }) => {
    await story(page, 'elements-sf-radial--selector');
    const offsets = await page.evaluate(() => {
      const dial = document.querySelector('sf-radial') as HTMLElement;
      const box = dial.getBoundingClientRect();
      const center = { x: box.left + box.width / 2, y: box.top + box.height / 2 };
      return [...(dial.shadowRoot?.querySelectorAll('.key') ?? [])].map((key) => {
        const shape = (key.querySelector('.shape') as Element).getBoundingClientRect();
        const text = (key.querySelector('text') as Element).getBoundingClientRect();
        const radius = (rect: DOMRect) =>
          Math.hypot(rect.left + rect.width / 2 - center.x, rect.top + rect.height / 2 - center.y);
        const outer = box.width / 2;
        // The text is further out than the middle of the ring, and inside the rim.
        return { text: radius(text), outer, shape: shape.width };
      });
    });
    const inner = (offsets[0]?.outer ?? 0) * 0.45;
    for (const { text, outer } of offsets) {
      expect(text).toBeGreaterThan((inner + outer) / 2);
      expect(text).toBeLessThan(outer - 8);
    }
    const justify = await page.evaluate(() => {
      const button = document.createElement('sf-button');
      button.slot = 'center';
      button.textContent = 'Fire';
      document.querySelector('sf-radial')?.append(button);
      return customElements.whenDefined('sf-button').then(async () => {
        await (button as HTMLElement & { updateComplete: Promise<unknown> }).updateComplete;
        return getComputedStyle(button.shadowRoot?.querySelector('.sf-pill') as Element)
          .justifyContent;
      });
    });
    expect(justify).toBe('center');
  });
});

test.describe('looping motion', () => {
  const running = (page: Page) =>
    page.evaluate(() => {
      const all: Animation[] = [];
      const walk = (root: Document | ShadowRoot) => {
        all.push(...root.getAnimations());
        for (const el of root.querySelectorAll('*')) if (el.shadowRoot) walk(el.shadowRoot);
      };
      walk(document);
      return all.map((a) => ({
        name: (a as CSSAnimation).animationName,
        state: a.playState,
        duration: Number(a.effect?.getComputedTiming().duration),
        loops: a.effect?.getComputedTiming().iterations === Number.POSITIVE_INFINITY,
      }));
    });

  test('every loop runs, and none cycles faster than once a second', async ({ page }) => {
    await story(page, 'compositions-motion--loops');
    const loops = await running(page);
    const names = new Set(loops.map((loop) => loop.name));
    for (const name of ['sf-alert-pulse', 'sf-blink', 'sf-chase', 'sf-scan', 'sf-turn']) {
      expect(names, name).toContain(name);
    }
    for (const loop of loops) {
      expect(loop.loops, loop.name).toBe(true);
      expect(loop.state, loop.name).toBe('running');
      expect(loop.duration, loop.name).toBeGreaterThanOrEqual(1000);
    }
  });

  test('data-sf-motion="paused" pauses every loop inside it', async ({ page }) => {
    await story(page, 'compositions-motion--paused');
    const loops = await running(page);
    expect(loops.length).toBeGreaterThan(5);
    expect(new Set(loops.map((loop) => loop.state))).toEqual(new Set(['paused']));
  });

  test('nothing moves, and the scan line and beam are not drawn, under reduced motion', async ({
    page,
  }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await story(page, 'compositions-motion--loops');
    expect(await running(page)).toEqual([]);
    const shown = await page.evaluate(() =>
      ['sf-viewport', 'sf-plot'].map((tag) => {
        const part = document
          .querySelector(tag)
          ?.shadowRoot?.querySelector('.sf-viewport__scan, .sf-plot__sweep') as HTMLElement;
        return getComputedStyle(part).display;
      }),
    );
    expect(shown).toEqual(['none', 'none']);
  });

  test('one-shot effects play once, and not at all under reduced motion', async ({ page }) => {
    const shots = () =>
      page.evaluate(() => {
        const all: Animation[] = [];
        const walk = (root: Document | ShadowRoot) => {
          all.push(...root.getAnimations());
          for (const el of root.querySelectorAll('*')) if (el.shadowRoot) walk(el.shadowRoot);
        };
        walk(document);
        return all.map((a) => [
          (a as CSSAnimation).animationName,
          a.effect?.getComputedTiming().iterations,
        ]);
      });
    await story(page, 'compositions-motion--power-up');
    const playing = await shots();
    const names = new Set(playing.map(([name]) => name));
    expect(names).toContain('sf-power-up');
    expect(names).toContain('sf-typed');
    for (const [, iterations] of playing) expect(iterations).toBe(1);
    // Afterwards everything is fully shown.
    await page.waitForTimeout(2600);
    expect(await shots()).toEqual([]);
    await expect(page.getByText('All systems nominal')).toBeVisible();
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await story(page, 'compositions-motion--power-up');
    expect(await shots()).toEqual([]);
  });

  test('the dial outline travels to a newly chosen key, then rests on it', async ({ page }) => {
    await story(page, 'elements-sf-radial--selector');
    const dial = page.getByRole('toolbar', { name: 'Bearing' });
    const marks = () =>
      page.evaluate(() => {
        const root = document.querySelector('sf-radial')?.shadowRoot as ShadowRoot;
        return {
          traveling: root.querySelectorAll('.mark--travel').length,
          resting: root.querySelectorAll('.key .mark').length,
        };
      });
    expect(await marks()).toEqual({ traveling: 0, resting: 1 });
    // The brackets are lines only: nothing is filled between their arms.
    const fill = await page.evaluate(() => {
      const root = document.querySelector('sf-radial')?.shadowRoot as ShadowRoot;
      return getComputedStyle(root.querySelector('.key .mark') as Element).fill;
    });
    expect(fill).toBe('none');
    await dial.getByRole('button', { name: 'Bearing 180' }).click();
    await expect.poll(async () => (await marks()).traveling).toBe(1);
    await expect.poll(marks).toEqual({ traveling: 0, resting: 1 });
    // Under reduced motion the outline simply appears on the new key.
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await story(page, 'elements-sf-radial--selector');
    await page
      .getByRole('toolbar', { name: 'Bearing' })
      .getByRole('button', { name: 'Bearing 090' })
      .click();
    await page.waitForTimeout(60);
    expect(await marks()).toEqual({ traveling: 0, resting: 1 });
  });
});

test.describe('custom properties set on an element', () => {
  test('reach inside it: hook and sweep arms, elbow arm, panel color', async ({ page }) => {
    await story(page, 'elements-sf-hook--orientations');
    const result = await page.evaluate(async () => {
      const make = async (tag: string, style: string) => {
        const el = document.createElement(tag) as HTMLElement & {
          updateComplete?: Promise<unknown>;
        };
        el.setAttribute('style', style);
        document.body.append(el);
        await customElements.whenDefined(tag);
        await el.updateComplete;
        return el.shadowRoot as ShadowRoot;
      };
      const hook = await make('sf-hook', '--sf-hook-arm:150px;--sf-hook-bar:40px');
      const sweep = await make('sf-sweep', '--sf-sweep-arm:130px');
      const elbow = await make('sf-elbow', '--sf-elbow-arm:140px;display:block;block-size:200px');
      const panel = await make('sf-panel', '--sf-panel-color:rgb(1, 2, 3)');
      const inner = getComputedStyle(hook.querySelector('.sf-hook') as Element);
      return {
        hookArm: inner.paddingInlineStart,
        hookBar: inner.paddingBlockStart,
        sweepArm: getComputedStyle(
          sweep.querySelector('.sf-sweep') as Element,
        ).gridTemplateColumns.split(' ')[1],
        elbowArm: getComputedStyle(elbow.querySelector('.sf-elbow') as Element)
          .getPropertyValue('--sf-own-elbow-arm')
          .trim(),
        panel: getComputedStyle(panel.querySelector('.sf-panel__side') as Element).backgroundColor,
      };
    });
    expect(result).toEqual({
      hookArm: '150px',
      hookBar: '40px',
      sweepArm: '130px',
      elbowArm: '140px',
      panel: 'rgb(1, 2, 3)',
    });
  });
});

// Checks that every theme follows the design grammar's color rules.
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { test } from 'node:test';
import { oklch } from './oklch.mjs';

const themes = JSON.parse(await readFile(new URL('../dist/themes.json', import.meta.url), 'utf8'));
const fills = ['primary', 'secondary', 'tertiary', 'accent', 'neutral', 'alert', 'caution'];

for (const [theme, color] of Object.entries(themes)) {
  test(`${theme}: every text-bearing fill is at OKLCH L 0.60 or higher (C5, C6)`, () => {
    for (const role of fills) {
      const { l } = oklch(color[role]);
      assert.ok(l >= 0.6, `${role} has L ${l.toFixed(3)}`);
    }
  });

  test(`${theme}: caution is at least 0.08 OKLCH L lighter than primary (C9 decision)`, () => {
    const diff = oklch(color.caution).l - oklch(color.primary).l;
    assert.ok(diff >= 0.08, `caution is only ${diff.toFixed(3)} lighter than primary`);
  });

  test(`${theme}: primary is the most chromatic fill (C5)`, () => {
    const primary = oklch(color.primary).c;
    for (const role of ['secondary', 'tertiary', 'accent', 'neutral']) {
      const { c } = oklch(color[role]);
      assert.ok(primary >= c, `${role} (${c.toFixed(3)}) beats primary (${primary.toFixed(3)})`);
    }
  });

  test(`${theme}: alert hue sits in the red family, 25 to 40 (C2), and no other fill does`, () => {
    const { h } = oklch(color.alert);
    assert.ok(h >= 25 && h <= 40, `alert hue is ${h.toFixed(1)}`);
    // The red alert frame scheme is red by design; the alert banner keeps its label and pattern.
    if (theme === 'alert-red') return;
    for (const role of ['primary', 'secondary', 'tertiary', 'accent']) {
      const { h: hue, c } = oklch(color[role]);
      assert.ok(
        c < 0.08 || hue < 22 || hue > 43,
        `${role} (hue ${hue.toFixed(1)}) reads as alert red`,
      );
    }
  });

  test(`${theme}: the surface is dark, OKLCH L 0.25 or lower (C1)`, () => {
    const { l } = oklch(color.surface);
    assert.ok(l <= 0.25, `surface has L ${l.toFixed(3)}`);
  });
}

test('relics: secondary sits in the violet family, 280 to 345 (C2, C3)', () => {
  const { h } = oklch(themes.relics.secondary);
  assert.ok(h >= 280 && h <= 345, `secondary hue is ${h.toFixed(1)}`);
});

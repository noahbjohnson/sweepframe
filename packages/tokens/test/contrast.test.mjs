// WCAG 2.2 contrast checks on every built theme. Runs after `build` in CI.
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { test } from 'node:test';

const themes = JSON.parse(await readFile(new URL('../dist/themes.json', import.meta.url), 'utf8'));

function luminance(hex) {
  const [r, g, b] = hex
    .replace('#', '')
    .match(/../g)
    .map((h) => Number.parseInt(h, 16) / 255)
    .map((c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

export function contrast(a, b) {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}

// Bynar is the high-contrast theme, held to WCAG AAA (1.4.6) for text.
const textMinimum = (theme) => (theme === 'bynar' ? 7 : 4.5);

test('every theme defines the same roles as the default', () => {
  const expected = Object.keys(themes.relics).sort();
  for (const [theme, color] of Object.entries(themes)) {
    assert.deepEqual(Object.keys(color).sort(), expected, `${theme} roles differ`);
  }
});

for (const [theme, color] of Object.entries(themes)) {
  const roles = Object.keys(color).filter(
    (name) => !name.startsWith('on-') && name !== 'focus' && name !== 'muted',
  );

  test(`${theme}: every role has an on-color`, () => {
    for (const role of roles) assert.ok(`on-${role}` in color, `missing on-${role}`);
  });

  test(`${theme}: text on every role meets ${textMinimum(theme)}:1`, () => {
    for (const role of roles) {
      const ratio = contrast(color[role], color[`on-${role}`]);
      assert.ok(ratio >= textMinimum(theme), `${role} / on-${role} is ${ratio.toFixed(2)}:1`);
    }
  });

  test(`${theme}: every fill, the muted tier and focus meet 3:1 against the surface (WCAG 1.4.11)`, () => {
    for (const role of [...roles.filter((r) => r !== 'surface'), 'muted', 'focus']) {
      const ratio = contrast(color[role], color.surface);
      assert.ok(ratio >= 3, `${role} on surface is ${ratio.toFixed(2)}:1`);
    }
  });
}

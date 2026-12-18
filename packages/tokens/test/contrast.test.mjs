// WCAG 2.2 contrast checks on the built tokens. Runs after `build` in CI.
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { test } from 'node:test';

const { color } = JSON.parse(
  await readFile(new URL('../dist/tokens.json', import.meta.url), 'utf8'),
);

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

const roles = Object.keys(color).filter((name) => !name.startsWith('on-') && name !== 'focus');

test('every role has an on-color', () => {
  for (const role of roles) assert.ok(`on-${role}` in color, `missing on-${role}`);
});

for (const role of roles) {
  test(`text on ${role} meets 4.5:1 (WCAG 1.4.3)`, () => {
    const ratio = contrast(color[role], color[`on-${role}`]);
    assert.ok(ratio >= 4.5, `${role} / on-${role} is ${ratio.toFixed(2)}:1`);
  });
}

for (const role of roles.filter((r) => r !== 'surface')) {
  test(`${role} against surface meets 3:1 (WCAG 1.4.11)`, () => {
    const ratio = contrast(color[role], color.surface);
    assert.ok(ratio >= 3, `${role} on surface is ${ratio.toFixed(2)}:1`);
  });
}

test('focus ring against surface meets 3:1 (WCAG 1.4.11)', () => {
  assert.ok(contrast(color.focus, color.surface) >= 3);
});

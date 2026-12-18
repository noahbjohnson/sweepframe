// Checks that the palette follows the design grammar's color rules.
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { test } from 'node:test';
import { oklch } from './oklch.mjs';

const { color } = JSON.parse(
  await readFile(new URL('../dist/tokens.json', import.meta.url), 'utf8'),
);
const fills = ['primary', 'secondary', 'tertiary', 'accent', 'neutral', 'alert', 'caution'];

test('every text-bearing fill is at OKLCH L 0.60 or higher (C5, C6)', () => {
  for (const role of fills) {
    const { l } = oklch(color[role]);
    assert.ok(l >= 0.6, `${role} has L ${l.toFixed(3)}`);
  }
});

test('caution is at least 0.08 OKLCH L lighter than primary (C9 decision)', () => {
  const diff = oklch(color.caution).l - oklch(color.primary).l;
  assert.ok(diff >= 0.08, `caution is only ${diff.toFixed(3)} lighter than primary`);
});

test('primary is the most chromatic fill (C5)', () => {
  const c = Object.fromEntries(
    fills.filter((r) => r !== 'alert' && r !== 'caution').map((r) => [r, oklch(color[r]).c]),
  );
  for (const [role, chroma] of Object.entries(c)) {
    if (role !== 'primary')
      assert.ok(
        c.primary >= chroma,
        `${role} (${chroma.toFixed(3)}) beats primary (${c.primary.toFixed(3)})`,
      );
  }
});

test('alert hue sits in the red family, 25 to 40 (C2)', () => {
  const { h } = oklch(color.alert);
  assert.ok(h >= 25 && h <= 40, `alert hue is ${h.toFixed(1)}`);
});

test('secondary sits in the violet family, 280 to 345 (C2, C3)', () => {
  const { h } = oklch(color.secondary);
  assert.ok(h >= 280 && h <= 345, `secondary hue is ${h.toFixed(1)}`);
});

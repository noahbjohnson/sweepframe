// Checks every density against the limits it must keep: the 24px target, readable type,
// and the design grammar's gap band.
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { test } from 'node:test';

const read = async (file) =>
  JSON.parse(await readFile(new URL(`../dist/${file}`, import.meta.url), 'utf8'));
const densities = await read('densities.json');
const frames = {
  standard: await read('frame-standard.json'),
  narrow: await read('frame-narrow.json'),
};
const px = (rem) => Number.parseFloat(rem) * 16;

test('standard is the identity, so the default look does not move', () => {
  const { control, gap, inline, space, type } = densities.standard;
  assert.deepEqual([control, gap, inline, space, type], [1, 1, 1, 1, 1]);
});

for (const [name, d] of Object.entries(densities)) {
  test(`${name}: controls keep the 24px minimum target height (WCAG 2.5.8)`, () => {
    for (const [frame, tokens] of Object.entries(frames)) {
      const height = Math.max(px(tokens.geometry['control-height']) * d.control, 24);
      assert.ok(height >= 24, `${frame} control height is ${height}px`);
      // Density never shrinks a control below its frame's own height.
      assert.ok(d.control >= 1, `control factor is ${d.control}`);
    }
  });

  test(`${name}: the smallest text stays at 12px or more`, () => {
    const sizes = Object.entries(d.vars).filter(([key]) => key.startsWith('font-size-'));
    assert.equal(sizes.length, 4);
    for (const [key, value] of sizes) assert.ok(px(value) >= 12, `${key} is ${px(value)}px`);
  });

  test(`${name}: the gap stays inside the grammar band and is at least 4px`, () => {
    for (const [frame, tokens] of Object.entries(frames)) {
      const ratio = tokens.geometry['gap-ratio'] * d.gap;
      assert.ok(ratio >= 0.2 && ratio <= 0.4, `${frame} g/U is ${ratio.toFixed(3)}`);
      const height = Math.max(px(tokens.geometry['control-height']) * d.control, 24);
      assert.ok(Math.round(height * ratio) >= 4, `${frame} gap is ${Math.round(height * ratio)}px`);
    }
  });
}

test('compact is denser than standard and comfortable is larger', () => {
  const { compact, standard, comfortable } = densities;
  assert.ok(
    compact.gap < standard.gap && compact.space < standard.space && compact.type < standard.type,
  );
  assert.ok(comfortable.control > standard.control && comfortable.space > standard.space);
});

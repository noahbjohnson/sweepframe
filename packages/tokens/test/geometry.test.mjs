// Checks each frame's ratio tokens against the design grammar's geometry bands (draft 2, reviewed: blend from 3.0 t).
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { test } from 'node:test';

const load = async (frame) =>
  JSON.parse(await readFile(new URL(`../dist/frame-${frame}.json`, import.meta.url), 'utf8'))
    .geometry;

// G6: band for R as a multiple of t, given k = w/t.
function outerBand(k) {
  let a;
  let b;
  if (k < 1.5) return [1.1, 1.35];
  if (k <= 3.0) [a, b] = [0.5, 1.0];
  else if (k < 4.5) [a, b] = [0.5 - 0.2 * (k - 3.0), 1.0 - 0.4 * (k - 3.0)];
  else [a, b] = [0.2, 0.4];
  return [Math.max(1, a * k), b * k];
}

const bands = {
  standard: { bar: [1.0, 1.1], sidebar: [4.7, 5.1], inner: [0.6, 0.72], gap: [0.2, 0.35] },
  narrow: { bar: [1.08, 1.14], sidebar: [2.2, 2.8], inner: [0.44, 0.48], gap: [0.25, 0.4] },
};

for (const frame of Object.keys(bands)) {
  test(`${frame} frame ratios sit inside the grammar bands`, async () => {
    const g = await load(frame);
    const b = bands[frame];
    const within = (v, [lo, hi], label) =>
      assert.ok(v >= lo && v <= hi, `${frame} ${label} ${v} outside ${lo} to ${hi}`);
    within(g['bar-ratio'], b.bar, 'U/B (G1)');
    within(g['sidebar-ratio'], b.sidebar, 'w/t (G5)');
    within(g['inner-ratio'], b.inner, 'r/R (G7)');
    within(g['gap-ratio'], b.gap, 'g/U (G2)');
    within(g['outer-ratio'], outerBand(g['sidebar-ratio']), 'R/t (G6)');
  });
}

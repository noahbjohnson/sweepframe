// Bundles tokens and the layer stack into one stylesheet with Lightning CSS.
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import browserslist from 'browserslist';
import { browserslistToTargets, transform } from 'lightningcss';

const require = createRequire(import.meta.url);
const targets = browserslistToTargets(
  browserslist(
    'last 2 Chrome versions, last 2 Firefox versions, last 2 Safari versions, last 2 Edge versions',
  ),
);

// Order matters only for readability; cascade layers set precedence.
const files = [
  'index.css',
  'geometry.css',
  'base.css',
  'primitives/pill.css',
  'primitives/bar.css',
  'primitives/block.css',
  'primitives/elbow.css',
  'primitives/panel.css',
  'primitives/readout.css',
  'primitives/alert.css',
  'primitives/cascade.css',
  'primitives/viewport.css',
  'primitives/table.css',
  'primitives/fields.css',
  'primitives/status.css',
  'primitives/meter.css',
  'primitives/plot.css',
  'primitives/dpad.css',
  'primitives/keys.css',
  'primitives/keygrid.css',
  'primitives/callout.css',
  'layout/frame.css',
  'layout/split.css',
  'layout/quad.css',
  'layout/strip.css',
  'layout/hook.css',
  'layout/sweep.css',
  'layout/wall.css',
  'layout/frame-narrow.css',
  'utilities.css',
  'motion.css',
];
const tokens = await readFile(require.resolve('@sweepframe/tokens/tokens.css'), 'utf8');
const parts = await Promise.all(
  files.map((f) => readFile(new URL(`./src/${f}`, import.meta.url), 'utf8')),
);
const source = Buffer.from([parts[0], tokens, ...parts.slice(1)].join('\n'));

await mkdir(new URL('./dist/', import.meta.url), { recursive: true });
for (const [file, minify] of [
  ['sweepframe.css', false],
  ['sweepframe.min.css', true],
]) {
  const { code, warnings } = transform({ filename: file, code: source, minify, targets });
  for (const w of warnings) console.warn(`css: ${w.message}`);
  await writeFile(new URL(`./dist/${file}`, import.meta.url), code);
  console.log(`css: wrote dist/${file} (${code.length} bytes)`);
}

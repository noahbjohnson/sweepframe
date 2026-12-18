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

const tokens = await readFile(require.resolve('@sweepframe/tokens/tokens.css'), 'utf8');
const layers = await readFile(new URL('./src/index.css', import.meta.url), 'utf8');
const geometry = await readFile(new URL('./src/geometry.css', import.meta.url), 'utf8');
const source = Buffer.from(`${layers}\n${tokens}\n${geometry}`);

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

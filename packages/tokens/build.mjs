// M0 placeholder build. M1 replaces this with Style Dictionary.
import { mkdir, readFile, writeFile } from 'node:fs/promises';

const source = JSON.parse(await readFile(new URL('./src/tokens.json', import.meta.url), 'utf8'));

export function flatten(tree, prefix = []) {
  return Object.entries(tree).flatMap(([key, node]) =>
    node && typeof node === 'object' && '$value' in node
      ? [[[...prefix, key].join('-'), node.$value]]
      : flatten(node, [...prefix, key]),
  );
}

const vars = flatten(source).map(([name, value]) => `  --sf-${name}: ${value};`);
const css = `@layer sf.tokens {\n  :root {\n${vars.map((v) => `  ${v}`).join('\n')}\n  }\n}\n`;

await mkdir(new URL('./dist/', import.meta.url), { recursive: true });
await writeFile(new URL('./dist/tokens.css', import.meta.url), css);
await writeFile(
  new URL('./dist/tokens.json', import.meta.url),
  `${JSON.stringify(source, null, 2)}\n`,
);
console.log(`tokens: wrote ${vars.length} custom properties`);

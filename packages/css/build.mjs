// M0 placeholder build: tokens + layer skeleton. M1 moves this to Lightning CSS.
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const tokens = await readFile(require.resolve('@sweepframe/tokens/tokens.css'), 'utf8');
const layers = await readFile(new URL('./src/index.css', import.meta.url), 'utf8');

await mkdir(new URL('./dist/', import.meta.url), { recursive: true });
await writeFile(new URL('./dist/sweepframe.css', import.meta.url), `${layers}\n${tokens}`);
console.log('css: wrote dist/sweepframe.css');

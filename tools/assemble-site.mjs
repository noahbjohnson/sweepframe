// Collects everything served at sweepframe.dev into dist/site.
// The docs site at the root, the Storybook workbench at /storybook/.
import { cp, rm } from 'node:fs/promises';

const out = new URL('../dist/site/', import.meta.url);
await rm(out, { recursive: true, force: true });
await cp(new URL('../apps/docs/dist/', import.meta.url), out, { recursive: true });
await cp(new URL('../apps/storybook/dist/', import.meta.url), new URL('./storybook/', out), {
  recursive: true,
});
console.log('site: assembled dist/site');

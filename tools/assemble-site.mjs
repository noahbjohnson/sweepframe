// Collects everything served at sweepframe.dev into dist/site.
// M0: the docs placeholder only. Storybook joins at /storybook/ in M2.
import { cp, rm } from 'node:fs/promises';

const out = new URL('../dist/site/', import.meta.url);
await rm(out, { recursive: true, force: true });
await cp(new URL('../apps/docs/dist/', import.meta.url), out, { recursive: true });
console.log('site: assembled dist/site');

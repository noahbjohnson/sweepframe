import { defineConfig } from 'astro/config';

// The docs site for sweepframe.dev. Storybook is assembled alongside it at /storybook/.
export default defineConfig({
  site: 'https://sweepframe.dev',
  trailingSlash: 'always',
  build: { format: 'directory' },
});

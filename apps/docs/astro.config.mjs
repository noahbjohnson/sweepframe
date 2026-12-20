import { defineConfig } from 'astro/config';

// The docs site for sweepframe.dev. Storybook is assembled alongside it at /storybook/.
export default defineConfig({
  site: 'https://sweepframe.dev',
  trailingSlash: 'always',
  // The Elements page became the Components section.
  redirects: { '/elements/': '/components/' },
  build: { format: 'directory' },
  // Compression drops the space where a line of text ends and the next starts with a tag.
  compressHTML: false,
});

/** @type {import('@storybook/web-components-vite').StorybookConfig} */
export default {
  stories: ['../stories/**/*.mdx', '../stories/**/*.stories.js'],
  addons: ['@storybook/addon-a11y', '@storybook/addon-docs'],
  framework: {
    name: '@storybook/web-components-vite',
    // The elements package's Custom Elements Manifest, for controls and code snippets.
    options: { customElementsManifest: '../../../packages/elements/custom-elements.json' },
  },
  core: { disableTelemetry: true },
};

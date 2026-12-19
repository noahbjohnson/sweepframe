import '@fontsource/antonio/400.css';
import '@fontsource/antonio/500.css';
import '@sweepframe/css';
import '@sweepframe/elements';
import { html } from 'lit';
import './preview.css';

/** @type {import('@storybook/web-components-vite').Preview} */
export default {
  globalTypes: {
    era: {
      description: 'Era: geometry and structure (data-sf-era)',
      toolbar: {
        title: 'Era',
        icon: 'component',
        items: [
          { value: 'late', title: 'Later television era' },
          { value: 'early', title: 'Earlier television era' },
        ],
        dynamicTitle: true,
      },
    },
  },
  initialGlobals: { era: 'late' },
  decorators: [
    (story, context) =>
      html`<div class="sf-root sb-stage" data-sf-era=${context.globals.era}>${story()}</div>`,
  ],
  parameters: {
    layout: 'fullscreen',
    backgrounds: { disable: true },
    a11y: {
      test: 'error',
      options: { runOnly: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'] },
    },
    controls: { expanded: true },
  },
};

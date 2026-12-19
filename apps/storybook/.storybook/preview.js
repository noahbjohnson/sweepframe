import '@fontsource/antonio/400.css';
import '@fontsource/antonio/500.css';
import '@sweepframe/css';
import '@sweepframe/elements';
import { html } from 'lit';
import './preview.css';

/** @type {import('@storybook/web-components-vite').Preview} */
export default {
  globalTypes: {
    frame: {
      description: 'Frame geometry (data-sf-frame)',
      toolbar: {
        title: 'Frame',
        icon: 'component',
        items: [
          { value: 'standard', title: 'Standard frame' },
          { value: 'narrow', title: 'Narrow frame' },
        ],
        dynamicTitle: true,
      },
    },
    theme: {
      description: 'Color theme (data-sf-theme)',
      toolbar: {
        title: 'Theme',
        icon: 'paintbrush',
        items: [
          { value: 'relics', title: 'Relics' },
          { value: 'haven', title: 'Haven' },
          { value: 'all-good-things', title: 'All Good Things' },
          { value: 'emissary', title: 'Emissary' },
          { value: 'tapestry', title: 'Tapestry' },
          { value: 'qpid', title: 'Qpid' },
          { value: 'bynar', title: 'Bynar (high contrast)' },
        ],
        dynamicTitle: true,
      },
    },
  },
  initialGlobals: { frame: 'standard', theme: 'relics' },
  decorators: [
    (story, context) =>
      html`<div
        class="sf-root sb-stage"
        data-sf-frame=${context.globals.frame}
        data-sf-theme=${context.globals.theme}
      >
        ${story()}
      </div>`,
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

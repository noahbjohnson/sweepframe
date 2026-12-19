import { html } from 'lit';
import { contours, starfield, wireframe } from './placeholders.js';

export default { title: 'Elements/sf-viewport', component: 'sf-viewport' };

export const Default = {
  render: () => html`<sf-viewport style="max-inline-size:36rem">
    ${starfield()}
    <span slot="caption">Long range scan · Sector 47 · 17:16:07</span>
  </sf-viewport>`,
};

export const Brackets = {
  render:
    () => html`<sf-viewport brackets tone="primary" style="max-inline-size:36rem;--sf-viewport-ratio:16 / 10">
    ${wireframe()}
    <span slot="caption">Field geometry · Scan 3069</span>
  </sf-viewport>`,
};

export const Grid = {
  render: () => html`<sf-viewport grid columns="4" rows="4" style="max-inline-size:36rem">
    ${contours()}
    <span slot="caption">Survey log · Grid reference</span>
  </sf-viewport>`,
};

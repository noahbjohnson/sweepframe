import { html } from 'lit';

export default { title: 'Elements/sf-panel', component: 'sf-panel' };

const controls = html`<sf-button-group label="Helm">
  <sf-button tone="tertiary">Scan</sf-button>
  <sf-button tone="secondary">Route</sf-button>
  <sf-button tone="primary">Engage</sf-button>
</sf-button-group>`;

export const Default = {
  render: () => html`<sf-panel heading="Helm" style="inline-size:360px">${controls}</sf-panel>`,
};

export const Collapsible = {
  render: () =>
    html`<sf-panel heading="Helm" collapsible style="inline-size:360px">${controls}</sf-panel>`,
};

export const Collapsed = {
  render: () =>
    html`<sf-panel heading="Helm" collapsible collapsed style="inline-size:360px">${controls}</sf-panel>`,
};

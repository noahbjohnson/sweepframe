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

/** Panels only as wide as a narrow body: the heading still starts past the inner curve. */
export const Narrow = {
  render: () => html`<div style="display:flex;gap:2rem;align-items:flex-start">
    <sf-panel heading="Status"><sf-readout value="47" label="Systems"></sf-readout></sf-panel>
    <sf-panel heading="Helm" collapsible><sf-button tone="primary">Engage</sf-button></sf-panel>
    <sf-panel heading="Helm" collapsible collapsed><sf-button tone="primary">Engage</sf-button></sf-panel>
  </div>`,
};

/** The bracket on the end side, and both sides in right-to-left text. */
export const EndSide = {
  render: () => html`<div style="display:grid;gap:1.5rem;max-inline-size:36rem">
    <sf-panel heading="Primary access" side="end">
      <sf-button-group label="Access">
        <sf-button>Open</sf-button>
        <sf-button tone="secondary">Seal</sf-button>
      </sf-button-group>
    </sf-panel>
    <sf-panel heading="Collapsible" side="end" collapsible>
      <p class="sf-status">Body</p>
    </sf-panel>
    <div dir="rtl" style="display:grid;gap:1.5rem">
      <sf-panel heading="Start side"><p class="sf-status">Body</p></sf-panel>
      <sf-panel heading="End side" side="end"><p class="sf-status">Body</p></sf-panel>
    </div>
  </div>`,
};

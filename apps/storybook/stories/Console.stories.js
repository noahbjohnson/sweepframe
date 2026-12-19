import { html } from 'lit';

export default {
  title: 'Compositions/Console',
  component: 'sf-frame',
  parameters: { layout: 'fullscreen' },
};

export const Console = {
  render: () => html`<sf-frame style="min-block-size:34rem;max-inline-size:1100px">
    <h1 slot="title">Operations</h1>
    <span slot="header" class="sf-bar__segment sf-bar__segment--fixed sf-role-secondary"></span>
    <a slot="nav" class="sf-block sf-role-tertiary" href="#helm">Helm</a>
    <a slot="nav" class="sf-block sf-role-secondary" href="#sensors">Sensors</a>
    <span slot="nav" class="sf-block sf-frame__spacer sf-role-muted" aria-hidden="true"></span>
    <a slot="nav" class="sf-block sf-role-primary" href="#logs">Logs</a>
    <div style="display:flex;flex-wrap:wrap;gap:2rem;align-items:flex-start">
      <sf-panel heading="Helm" collapsible>
        <sf-button-group label="Helm">
          <sf-button tone="tertiary">Scan</sf-button>
          <sf-button tone="secondary">Route</sf-button>
          <sf-button tone="primary">Engage</sf-button>
        </sf-button-group>
      </sf-panel>
      <sf-panel heading="Status">
        <div style="display:grid;gap:var(--sf-segment-gap)">
          <sf-readout value="47" label="Systems"></sf-readout>
          <sf-readout value="12" label="Sensors"></sf-readout>
        </div>
      </sf-panel>
      <sf-panel heading="Power">
        <div style="display:grid;gap:var(--sf-segment-gap);inline-size:12rem">
          <sf-toggle checked>Shields</sf-toggle>
          <sf-toggle tone="secondary">Lights</sf-toggle>
        </div>
      </sf-panel>
    </div>
  </sf-frame>`,
};

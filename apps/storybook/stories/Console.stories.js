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

const text = (content) =>
  html`<p style="margin:0;color:var(--sf-color-neutral);text-transform:uppercase">${content}</p>`;

/** Tabs as the main navigation of a frame's content, each tab holding its own panels. */
export const TabbedSections = {
  render: () => html`<sf-frame style="min-block-size:34rem;max-inline-size:1100px">
    <h1 slot="title">Engineering</h1>
    <a slot="nav" class="sf-block sf-role-tertiary" href="#overview" aria-current="page">Overview</a>
    <a slot="nav" class="sf-block sf-role-secondary" href="#crew">Crew</a>
    <span slot="nav" class="sf-block sf-frame__spacer sf-role-muted" aria-hidden="true"></span>
    <sf-tabs label="Systems" orientation="horizontal">
      <sf-tab>Power</sf-tab>
      <sf-tab>Sensors</sf-tab>
      <sf-tab>Logs</sf-tab>
      <sf-tab-panel>
        <div style="display:flex;flex-wrap:wrap;gap:2rem;align-items:flex-start">
          <sf-panel heading="Output">
            <div style="display:flex;gap:1.5rem">
              <sf-readout value="1048" label="Warp field"></sf-readout>
              <sf-readout value="97" label="Efficiency"></sf-readout>
            </div>
          </sf-panel>
          <sf-panel heading="Routing">
            <div style="display:grid;gap:var(--sf-segment-gap);inline-size:12rem">
              <sf-toggle checked>Main bus</sf-toggle>
              <sf-toggle tone="secondary">Auxiliary</sf-toggle>
            </div>
          </sf-panel>
        </div>
      </sf-tab-panel>
      <sf-tab-panel>${text('Twelve sensors active')}</sf-tab-panel>
      <sf-tab-panel>${text('No new entries')}</sf-tab-panel>
    </sf-tabs>
  </sf-frame>`,
};

/** A whole frame in the red alert colors, with the banner above the controls. */
export const RedAlert = {
  render: () => html`<div class="sf-root" data-sf-alert-frame="red">
    <sf-frame style="min-block-size:34rem;max-inline-size:1100px">
      <h1 slot="title">Tactical</h1>
      <a slot="nav" class="sf-block sf-role-tertiary" href="#shields">Shields</a>
      <a slot="nav" class="sf-block sf-role-secondary" href="#weapons">Weapons</a>
      <span slot="nav" class="sf-block sf-frame__spacer sf-role-muted" aria-hidden="true"></span>
      <div style="display:grid;gap:1.5rem">
        <sf-alert></sf-alert>
        <div style="display:flex;flex-wrap:wrap;gap:2rem;align-items:flex-start">
          <sf-panel heading="Defense">
            <div style="display:grid;gap:var(--sf-segment-gap);inline-size:12rem">
              <sf-toggle checked>Shields</sf-toggle>
              <sf-toggle checked tone="secondary">Damage control</sf-toggle>
            </div>
          </sf-panel>
          <sf-panel heading="Status">
            <div style="display:flex;gap:1.5rem">
              <sf-readout value="82" label="Shields"></sf-readout>
              <sf-readout value="4" label="Contacts"></sf-readout>
            </div>
          </sf-panel>
        </div>
      </div>
    </sf-frame>
  </div>`,
};

/** A settings form: toggles and buttons in a panel, submitted like any HTML form. */
export const SettingsForm = {
  render: () => html`<sf-frame style="min-block-size:30rem;max-inline-size:900px">
    <h1 slot="title">Settings</h1>
    <a slot="nav" class="sf-block sf-role-tertiary" href="#display" aria-current="page">Display</a>
    <a slot="nav" class="sf-block sf-role-secondary" href="#access">Access</a>
    <span slot="nav" class="sf-block sf-frame__spacer sf-role-muted" aria-hidden="true"></span>
    <form @submit=${(event) => event.preventDefault()}>
      <sf-panel heading="Display">
        <div style="display:grid;gap:var(--sf-segment-gap);inline-size:16rem">
          <sf-toggle name="motion" checked>Animation</sf-toggle>
          <sf-toggle name="contrast" tone="secondary">High contrast</sf-toggle>
          <sf-toggle name="compact" tone="secondary" disabled>Compact</sf-toggle>
        </div>
      </sf-panel>
      <sf-button-group label="Form actions" orientation="horizontal" style="margin-block-start:1.5rem">
        <sf-button type="submit" tone="primary">Apply</sf-button>
        <sf-button type="reset">Reset</sf-button>
      </sf-button-group>
    </form>
  </sf-frame>`,
};

import { html } from 'lit';

export default { title: 'Elements/sf-alert', component: 'sf-alert' };

export const Levels = {
  render: () => html`<div style="display:grid;gap:1rem;max-width:44rem">
    <sf-alert></sf-alert>
    <sf-alert level="yellow"></sf-alert>
    <sf-alert level="blue"></sf-alert>
    <sf-alert>Intruder alert</sf-alert>
  </div>`,
};

export const Pulse = {
  render: () => html`<div style="max-width:44rem"><sf-alert pulse></sf-alert></div>`,
};

/** The opt-in whole-frame recolor (red and white, blue and white) behind each banner. */
export const AlertFrames = {
  render: () => html`<div style="display:grid;gap:1.5rem;max-width:44rem">
    ${['red', 'blue'].map(
      (level) => html`<div
        data-sf-alert-frame=${level}
        class="sf-root"
        style="display:grid;gap:0.75rem;padding:1rem"
      >
        <sf-alert level=${level}></sf-alert>
        <div style="display:flex;gap:0.5rem;flex-wrap:wrap">
          <sf-button tone="primary">Shields</sf-button>
          <sf-button tone="secondary">Phasers</sf-button>
          <sf-button tone="tertiary">Comms</sf-button>
          <sf-button tone="accent">Sensors</sf-button>
          <sf-toggle checked>Damage control</sf-toggle>
        </div>
      </div>`,
    )}
  </div>`,
};

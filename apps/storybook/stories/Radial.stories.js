import { html } from 'lit';

export default { title: 'Elements/sf-radial', component: 'sf-radial' };

const keys = (labels, tones = []) =>
  labels.map(
    (label, index) =>
      html`<sf-radial-key tone=${tones[index % tones.length] ?? 'tertiary'}>${label}</sf-radial-key>`,
  );

/** Two rings of keys around a direction pad. */
export const Default = {
  render: () => html`<sf-radial label="Flight control">
    <sf-radial-ring>
      ${keys(['12', '47', '08', '31', '26', '90'], ['accent', 'primary'])}
    </sf-radial-ring>
    <sf-radial-ring start="-20">
      ${keys(['351', '412', '132', '874', '205', '633', '079', '540', '318'], ['tertiary', 'secondary', 'tertiary', 'accent'])}
    </sf-radial-ring>
    <sf-dpad slot="center" label="Heading" center-label="Hold heading" tone="primary"></sf-dpad>
  </sf-radial>`,
};

/**
 * A lopsided dial: the outer ring covers part of the circle, and keys on the open side
 * reach outward across several rings with `depth`.
 */
export const Fanned = {
  render: () => html`<sf-radial label="Mode select" style="--sf-radial-size:26rem" hub="0.3">
    <sf-radial-ring>
      ${keys(['331', '840', '08', '665', '821', '54'], ['accent', 'secondary'])}
    </sf-radial-ring>
    <sf-radial-ring>
      <sf-radial-key tone="tertiary">12</sf-radial-key>
      <sf-radial-key tone="primary" label="End program">End</sf-radial-key>
      <sf-radial-key tone="tertiary">154</sf-radial-key>
      <sf-radial-key tone="secondary">979</sf-radial-key>
      <sf-radial-key tone="tertiary">877</sf-radial-key>
      <sf-radial-key tone="accent" depth="2">70</sf-radial-key>
      <sf-radial-key tone="secondary" depth="3" span="1.5" label="Sensor sweep">Sweep</sf-radial-key>
      <sf-radial-key tone="tertiary" depth="2">59</sf-radial-key>
      <sf-radial-key tone="primary" depth="3" span="1.5">120</sf-radial-key>
      <sf-radial-key tone="secondary">54</sf-radial-key>
    </sf-radial-ring>
    <sf-radial-ring start="20" sweep="130">
      <sf-radial-key tone="secondary" span="2">700</sf-radial-key>
      <sf-radial-key tone="tertiary">200</sf-radial-key>
      <sf-radial-key tone="accent">640</sf-radial-key>
    </sf-radial-ring>
    <sf-dpad slot="center" label="Step" tone="tertiary"></sf-dpad>
  </sf-radial>`,
};

/** Keys that choose one of a set: the page marks the chosen key `selected`. */
export const Selector = {
  render: () => {
    const choose = (event) => {
      for (const key of event.currentTarget.querySelectorAll('sf-radial-key')) {
        key.selected = key === event.detail.key;
      }
      document.getElementById('bearing').value = event.detail.value;
    };
    return html`<div style="display:flex;gap:2rem;align-items:center">
      <sf-radial label="Bearing" hub="0.45" style="--sf-radial-size:18rem" @sf-select=${choose}>
        <sf-radial-ring start="-22.5">
          ${['000', '045', '090', '135', '180', '225', '270', '315'].map(
            (bearing, index) =>
              html`<sf-radial-key
                label="Bearing ${bearing}"
                tone=${index % 2 ? 'secondary' : 'tertiary'}
                ?selected=${index === 0}
                ?disabled=${index === 5}
                >${bearing}</sf-radial-key
              >`,
          )}
        </sf-radial-ring>
        <sf-readout slot="center" id="bearing" value="000" label="Bearing" live></sf-readout>
      </sf-radial>
    </div>`;
  },
};

/** A dial without a hub, as a plain ring of shapes with one live key. */
export const Decorative = {
  render: () => html`<sf-radial label="Status ring" hub="0.55" style="--sf-radial-size:14rem">
    <sf-radial-ring start="10">
      <sf-radial-key fixed span="3" tone="tertiary"></sf-radial-key>
      <sf-radial-key fixed tone="accent"></sf-radial-key>
      <sf-radial-key fixed span="2" tone="secondary"></sf-radial-key>
      <sf-radial-key tone="primary">Reset</sf-radial-key>
      <sf-radial-key fixed span="2" tone="tertiary"></sf-radial-key>
    </sf-radial-ring>
  </sf-radial>`,
};

/** A helm station: the dial beside its keys and readouts. */
export const Helm = {
  render: () => html`<sf-panel heading="Flight control" tone="secondary">
    <div style="display:grid;grid-template-columns:auto minmax(12rem,1fr);gap:2rem;align-items:center">
      <sf-radial label="Course">
        <sf-radial-ring>
          ${keys(['12', '47', '08', '31', '26', '90'], ['accent', 'primary'])}
        </sf-radial-ring>
        <sf-radial-ring start="-90" sweep="250">
          ${keys(['351', '412', '132', '874', '205', '633'], ['tertiary', 'secondary'])}
        </sf-radial-ring>
        <sf-dpad slot="center" label="Heading" center-label="Hold heading" tone="primary" repeat></sf-dpad>
      </sf-radial>
      <div style="display:grid;gap:1rem">
        <sf-button-group label="Mode" orientation="vertical">
          <sf-button tone="accent">Course select</sf-button>
          <sf-button tone="secondary">Telemetry</sf-button>
          <sf-button tone="primary">Engage</sf-button>
        </sf-button-group>
        <div style="display:flex;gap:1.5rem">
          <sf-readout value="217" label="Heading"></sf-readout>
          <sf-readout value="6.2" label="Warp"></sf-readout>
        </div>
      </div>
    </div>
  </sf-panel>`,
};

/** Asked to be too small: the hub still holds its pad and every ring keeps a 24px target. */
export const TooSmall = {
  render: () => html`<sf-radial label="Cramped" hub="0.2" style="--sf-radial-size:8rem">
    <sf-radial-ring>${keys(['1', '2', '3', '4'], ['accent', 'secondary'])}</sf-radial-ring>
    <sf-radial-ring>${keys(['5', '6', '7', '8', '9'], ['tertiary', 'primary'])}</sf-radial-ring>
    <sf-dpad slot="center" label="Step"></sf-dpad>
  </sf-radial>`,
};

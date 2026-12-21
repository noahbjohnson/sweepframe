import { html } from 'lit';
import { starfield } from './placeholders.js';

export default { title: 'Compositions/Motion' };

const loops = html`<div style="display:grid;gap:1.5rem;max-inline-size:44rem">
  <sf-alert level="red" pulse>Red alert</sf-alert>
  <div style="display:grid;grid-template-columns:1fr 1fr;gap:1.5rem;align-items:start">
    <sf-viewport scan>
      ${starfield(9)}
      <span slot="caption">Scanning</span>
    </sf-viewport>
    <sf-plot label="Contacts" sweep columns="6" rows="6" style="--sf-plot-ratio:1">
      <sf-plot-point x="30" y="70">Relay</sf-plot-point>
      <sf-plot-point x="68" y="34" tone="alert" marker="square">Hazard</sf-plot-point>
    </sf-plot>
  </div>
  <div class="sf-strip sf-strip--chase">
    <span class="sf-strip__block sf-role-accent">RG 137</span>
    <span class="sf-strip__block sf-role-tertiary">HE 214</span>
    <span class="sf-strip__block sf-role-secondary">AN 805</span>
    <span class="sf-strip__block sf-role-accent">CA 115</span>
    <span class="sf-strip__block sf-role-tertiary">RI 715</span>
  </div>
  <p class="sf-status sf-status--caution sf-status--blink">Stand by</p>
  <sf-data-cascade columns="8" rows="4"></sf-data-cascade>
</div>`;

/** Every loop running. They stop for anyone who asks for reduced motion. */
export const Loops = { render: () => loops };

/** The same loops inside an element with data-sf-motion="paused". */
export const Paused = { render: () => html`<div data-sf-motion="paused">${loops}</div>` };

/** One-shot effects: a frame that powers up, and text that types in. Reload to replay. */
export const PowerUp = {
  render: () => html`<sf-frame reveal style="min-block-size:22rem">
    <h3 slot="title">Systems</h3>
    <a slot="nav" class="sf-block sf-role-tertiary" href="#1" aria-current="page">Status</a>
    <a slot="nav" class="sf-block sf-role-secondary" href="#2">Logs</a>
    <span slot="nav" class="sf-block sf-frame__spacer sf-role-muted" aria-hidden="true"></span>
    <div class="sf-reveal" style="display:grid;gap:1rem;justify-items:start">
      <p class="sf-status"><span class="sf-typed" style="--sf-typed-steps:22">All systems nominal</span></p>
      <table class="sf-table sf-table--typed">
        <tbody>
          <tr><td>Main power</td><td class="sf-table__num">100</td></tr>
          <tr><td>Auxiliary</td><td class="sf-table__num">87</td></tr>
          <tr><td>Reserve</td><td class="sf-table__num">64</td></tr>
        </tbody>
      </table>
      <sf-button-group label="Actions">
        <sf-button>Engage</sf-button>
        <sf-button tone="secondary">Hold</sf-button>
      </sf-button-group>
    </div>
  </sf-frame>`,
};

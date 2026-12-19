import { html } from 'lit';

export default { title: 'Elements/sf-meter', component: 'sf-meter' };

export const Single = {
  render: () =>
    html`<sf-meter label="Reserve" value="64" value-text="64%" style="max-inline-size:32rem"></sf-meter>`,
};

/** Several meters in an sf-meter-group make a bar chart with one shared scale. */
export const Group = {
  render: () => html`<div class="sf-meter-group" style="max-inline-size:36rem">
    <sf-meter label="Deck 4" value="92" tone="alert"></sf-meter>
    <sf-meter label="Deck 5" value="71" tone="alert"></sf-meter>
    <sf-meter label="Deck 6" value="48" tone="caution"></sf-meter>
    <sf-meter label="Deck 7" value="23"></sf-meter>
    <sf-meter label="Deck 8" value="9"></sf-meter>
  </div>`,
};

export const Ranges = {
  render: () => html`<div class="sf-meter-group" style="max-inline-size:36rem">
    <sf-meter label="Core" value="2400" min="0" max="4000" ticks="8" value-text="2400 K" tone="secondary"></sf-meter>
    <sf-meter label="Coolant" value="-12" min="-40" max="40" ticks="8" value-text="−12 °C" tone="accent"></sf-meter>
    <sf-meter label="Output" value="1.21" min="0" max="2" ticks="4" value-text="1.21 GW" tone="tertiary"></sf-meter>
  </div>`,
};

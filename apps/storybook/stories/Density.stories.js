import { html } from 'lit';

export default { title: 'Foundations/Density' };

const sample = (
  density,
) => html`<section data-sf-density=${density} style="display:grid;gap:var(--sf-space-4);align-content:start">
  <h2 style="margin:0;color:var(--sf-color-primary);font-size:var(--sf-font-size-lg);text-transform:uppercase;letter-spacing:var(--sf-font-tracking)">
    ${density}
  </h2>
  <sf-button-group label="${density} actions">
    <sf-button tone="primary">Engage</sf-button>
    <sf-button tone="secondary">Scan</sf-button>
    <sf-button tone="tertiary">Route</sf-button>
    <sf-button tone="accent">Hold</sf-button>
  </sf-button-group>
  <sf-toggle checked>Shields</sf-toggle>
  <div class="sf-meter-group" style="--sf-meter-group-label-size:4rem">
    <sf-meter label="Deck 4" value="92" tone="alert"></sf-meter>
    <sf-meter label="Deck 5" value="48" tone="caution"></sf-meter>
    <sf-meter label="Deck 6" value="23"></sf-meter>
  </div>
  <table class="sf-table">
    <tbody>
      <tr><td>Survey 12</td><td class="sf-table__num">21:02:10</td></tr>
      <tr aria-current="true"><td>Survey 13</td><td class="sf-table__num">22:15:58</td></tr>
      <tr><td>Survey 14</td><td class="sf-table__num">22:16:46</td></tr>
    </tbody>
  </table>
</section>`;

/** The same content at each density. The frame's bars and side arm are not affected. */
export const AllDensities = {
  render:
    () => html`<div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:2.5rem;max-inline-size:66rem">
    ${sample('compact')} ${sample('standard')} ${sample('comfortable')}
  </div>`,
};

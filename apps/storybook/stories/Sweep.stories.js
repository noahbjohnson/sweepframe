import { html } from 'lit';

export default { title: 'Elements/sf-sweep', component: 'sf-sweep' };

const bank = (cells, columns, tones = ['tertiary', 'secondary', 'accent']) => html`<div
  class="sf-key-grid"
  style="--sf-key-grid-columns:${columns}"
>
  ${cells.map((cell, index) =>
    /^\d+$/.test(cell)
      ? html`<span class="sf-key-grid__number">${cell}</span>`
      : html`<sf-button tone=${tones[index % tones.length]}>${cell}</sf-button>`,
  )}
</div>`;

const left = ['Scan', 'Trace', '30', 'Route', 'Relay', '44', 'Hail', 'Log', '71'];
const right = ['55', 'Vent', 'Seal', '32', 'Trim', 'Bias'];

/** One band joining two regions. */
export const Default = {
  render: () => html`<sf-sweep label="Operations" style="max-inline-size:48rem">
    ${bank(left, 3)}
    <div slot="second">${bank(right, 3)}</div>
  </sf-sweep>`,
};

/** Mirrored, in another color, with a slimmer arm. */
export const Flipped = {
  render:
    () => html`<sf-sweep flip tone="secondary" style="max-inline-size:48rem;--sf-sweep-arm:4rem">
    ${bank(right, 3)}
    <div slot="second">${bank(left, 3)}</div>
  </sf-sweep>`,
};

/** In right-to-left text the band mirrors with the writing direction. */
export const RightToLeft = {
  render: () => html`<div dir="rtl">
    <sf-sweep tone="accent" style="max-inline-size:48rem">
      ${bank(left, 3)}
      <div slot="second">${bank(right, 3)}</div>
    </sf-sweep>
  </div>`,
};

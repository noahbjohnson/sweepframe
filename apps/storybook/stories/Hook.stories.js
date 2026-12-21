import { html } from 'lit';

export default { title: 'Elements/sf-hook', component: 'sf-hook' };

const grid = (rows, tones = ['tertiary', 'secondary', 'accent']) => html`<div
  class="sf-key-grid"
  style="--sf-key-grid-columns:${rows[0].length}"
>
  ${rows
    .flat()
    .map((cell, index) =>
      /^\d+$/.test(cell)
        ? html`<span class="sf-key-grid__number">${cell}</span>`
        : html`<sf-button tone=${tones[index % tones.length]}>${cell}</sf-button>`,
    )}
</div>`;

const bankA = [
  ['Scan', 'Trace', '30', 'Lock'],
  ['Route', 'Relay', '44', 'Hold'],
  ['Hail', 'Log', '71', 'Send'],
];
const bankB = [
  ['55', 'Vent', 'Seal', '3'],
  ['32', 'Trim', 'Bias', '12'],
];

/** The four orientations, each holding a bank of keys. */
export const Orientations = {
  render: () => html`<div style="display:grid;grid-template-columns:repeat(2,max-content);gap:2rem">
    ${['top-start', 'top-end', 'bottom-start', 'bottom-end'].map(
      (orientation, index) =>
        html`<sf-hook
          orientation=${orientation}
          label=${`Bank ${index + 1}`}
          tone=${['primary', 'secondary', 'tertiary', 'accent'][index]}
        >
          ${grid(bankB)}
        </sf-hook>`,
    )}
  </div>`,
};

/** Two hooks of opposite hands, back to back, as on the wide consoles. */
export const BackToBack = {
  render: () => html`<div class="sf-surface" style="max-inline-size:60rem">
    <sf-hook orientation="top-end" tone="accent" label="Sensor control">${grid(bankA)}</sf-hook>
    <sf-hook orientation="top-start" tone="secondary" label="Flight control">${grid(bankB)}</sf-hook>
  </div>`,
};

/** A hook inside a hook. */
export const Nested = {
  render: () => html`<sf-hook label="Primary access" style="max-inline-size:40rem">
    <div style="display:grid;gap:1rem">
      ${grid(bankB)}
      <sf-hook orientation="bottom-end" tone="tertiary" label="Auxiliary" style="--sf-hook-arm:4rem">
        ${grid(bankA)}
      </sf-hook>
    </div>
  </sf-hook>`,
};

/** A bank of keys on its own: pills with numerals set among them. */
export const KeyGrid = {
  render: () => grid(bankA),
};

/** A console surface: a dial, then hooks back to back and nested. */
export const Surface = {
  render: () => html`<div class="sf-surface" style="align-items:start">
    <sf-radial class="sf-surface__fixed" label="Course" hub="0.4" style="--sf-radial-size:17rem">
      <sf-radial-ring>
        ${['12', '41', '27', '33', '08', '54'].map(
          (key, index) =>
            html`<sf-radial-key tone=${index % 2 ? 'secondary' : 'accent'}>${key}</sf-radial-key>`,
        )}
      </sf-radial-ring>
      <sf-radial-ring start="-100" sweep="200">
        ${['351', '412', '132', '874', '205'].map(
          (key, index) =>
            html`<sf-radial-key tone=${index % 2 ? 'primary' : 'tertiary'}>${key}</sf-radial-key>`,
        )}
      </sf-radial-ring>
      <sf-dpad slot="center" label="Heading"></sf-dpad>
    </sf-radial>
    <sf-hook orientation="top-end" tone="accent" label="Sensor control">${grid(bankA)}</sf-hook>
    <sf-hook orientation="top-start" tone="secondary" label="Flight control">
      <div style="display:grid;gap:1rem">
        ${grid(bankB)}
        <sf-hook orientation="bottom-start" tone="tertiary" label="Trim" style="--sf-hook-arm:4rem">
          ${grid(bankB, ['accent', 'tertiary'])}
        </sf-hook>
      </div>
    </sf-hook>
  </div>`,
};

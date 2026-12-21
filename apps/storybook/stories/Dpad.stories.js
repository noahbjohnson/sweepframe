import { html } from 'lit';
import { starfield } from './placeholders.js';

export default { title: 'Elements/sf-dpad', component: 'sf-dpad' };

export const Default = {
  render: () => html`<sf-dpad label="Pan"></sf-dpad>`,
};

export const WithCenter = {
  render: () => html`<div style="display:flex;gap:2rem;align-items:center">
    <sf-dpad label="Heading" center-label="Hold position" tone="secondary"></sf-dpad>
    <sf-dpad label="Zoom" tone="primary" style="--sf-dpad-size:7rem"></sf-dpad>
    <sf-dpad label="Locked" disabled></sf-dpad>
  </div>`,
};

/** A pad steering a marker on a plot, with the position read out beside it. */
export const Steering = {
  render: () => {
    const move = (event) => {
      const point = document.getElementById('craft');
      const step = { up: [0, 5], down: [0, -5], left: [-5, 0], right: [5, 0], center: [0, 0] }[
        event.detail.direction
      ];
      if (event.detail.direction === 'center') {
        point.x = 50;
        point.y = 50;
      } else {
        point.x = Math.min(95, Math.max(5, point.x + step[0]));
        point.y = Math.min(95, Math.max(5, point.y + step[1]));
      }
      document.getElementById('position').value = `${point.x} ${point.y}`;
    };
    return html`<div style="display:grid;grid-template-columns:minmax(0,28rem) auto;gap:2rem;align-items:center">
      <sf-plot label="Position" columns="10" rows="10" style="--sf-plot-ratio:1">
        <sf-plot-point id="craft" x="50" y="50" tone="caution" marker="triangle">Craft</sf-plot-point>
      </sf-plot>
      <div style="display:grid;gap:1.5rem;justify-items:center">
        <sf-dpad label="Steer" center-label="Return to center" repeat @sf-move=${move}></sf-dpad>
        <sf-readout id="position" value="50 50" label="Position" live></sf-readout>
      </div>
    </div>`;
  },
};

/** Panning a picture in a viewport. */
export const Console = {
  render: () => html`<div style="display:flex;gap:2rem;align-items:center">
    <sf-viewport style="inline-size:26rem">
      ${starfield(4)}
      <span slot="caption">Forward view</span>
    </sf-viewport>
    <sf-dpad label="Pan view" center-label="Reset view" tone="secondary"></sf-dpad>
  </div>`,
};

/** Every disc color: the keys always take a color that stands apart from the disc. */
export const Tones = {
  render: () => html`<div style="display:flex;flex-wrap:wrap;gap:1.5rem">
    ${['primary', 'secondary', 'tertiary', 'accent', 'neutral'].map(
      (tone) => html`<sf-dpad label=${tone} center-label="Center" tone=${tone}></sf-dpad>`,
    )}
  </div>`,
};

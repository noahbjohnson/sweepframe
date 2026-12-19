import { html } from 'lit';

export default { title: 'Elements/sf-toggle', component: 'sf-toggle' };

export const States = {
  render: () => html`<div style="display:grid;gap:var(--sf-segment-gap);inline-size:240px">
    <sf-toggle>Shields</sf-toggle>
    <sf-toggle checked tone="secondary">Sensors</sf-toggle>
    <sf-toggle checked tone="accent" on-label="Auto" off-label="Manual">Mode</sf-toggle>
    <sf-toggle disabled>Cloak</sf-toggle>
  </div>`,
};

export const InAForm = {
  render: () => html`<form
    style="display:grid;gap:var(--sf-segment-gap);inline-size:240px"
    @submit=${(e) => {
      e.preventDefault();
      const data = new FormData(e.target);
      e.target.querySelector('p').textContent = `Lights: ${data.get('lights') ?? 'none'}`;
    }}
  >
    <sf-toggle name="lights" value="dimmed">Lights</sf-toggle>
    <sf-button type="submit" tone="primary">Apply</sf-button>
    <p style="margin:0;color:var(--sf-color-neutral)" aria-live="polite"></p>
  </form>`,
};

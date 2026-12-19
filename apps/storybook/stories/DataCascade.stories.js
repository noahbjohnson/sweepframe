import { html } from 'lit';

export default { title: 'Elements/sf-data-cascade', component: 'sf-data-cascade' };

export const Cascade = {
  render: () => html`<sf-data-cascade columns="8" rows="10"></sf-data-cascade>`,
};

export const Continuous = {
  render: () => html`<div style="display:grid;gap:1rem;justify-items:start">
    <sf-data-cascade id="cascade" columns="6" rows="6" seed="1701" continuous></sf-data-cascade>
    <sf-toggle
      @change=${(event) => {
        document.getElementById('cascade').paused = event.target.checked;
      }}
      >Pause</sf-toggle
    >
  </div>`,
};

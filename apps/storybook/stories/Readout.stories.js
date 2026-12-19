import { html } from 'lit';

export default { title: 'Elements/sf-readout', component: 'sf-readout' };

export const Values = {
  render: () => html`<div style="display:flex;gap:2rem">
    <sf-readout value="47" label="Systems"></sf-readout>
    <sf-readout value="7" digits="4" label="Padded"></sf-readout>
    <sf-readout value="2271.4" label="Stardate"></sf-readout>
  </div>`,
};

export const CountUp = {
  render: () => html`<div style="display:flex;gap:2rem;align-items:center">
    <sf-readout id="counter" value="1048" label="Warp field" count-up live></sf-readout>
    <sf-button
      tone="primary"
      @click=${() => {
        const r = document.getElementById('counter');
        r.value = String(Number(r.value) + 250);
      }}
      >Increase</sf-button
    >
  </div>`,
};

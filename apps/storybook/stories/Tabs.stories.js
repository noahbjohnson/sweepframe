import { html } from 'lit';

export default { title: 'Elements/sf-tabs', component: 'sf-tabs' };

const panel = (text) =>
  html`<p style="margin:0;color:var(--sf-color-neutral);text-transform:uppercase">${text}</p>`;

export const Vertical = {
  render: () => html`<sf-tabs label="Sections" style="max-inline-size:720px">
    <sf-tab>Systems</sf-tab>
    <sf-tab>Sensors</sf-tab>
    <sf-tab>Logs</sf-tab>
    <sf-tab-panel>${panel('All systems nominal')}</sf-tab-panel>
    <sf-tab-panel>${panel('Twelve sensors active')}</sf-tab-panel>
    <sf-tab-panel>${panel('No new entries')}</sf-tab-panel>
  </sf-tabs>`,
};

export const Horizontal = {
  render:
    () => html`<sf-tabs label="Views" orientation="horizontal" selected="1" style="max-inline-size:720px">
    <sf-tab>Overview</sf-tab>
    <sf-tab>Detail</sf-tab>
    <sf-tab>History</sf-tab>
    <sf-tab-panel>${panel('Overview')}</sf-tab-panel>
    <sf-tab-panel>${panel('Detail')}</sf-tab-panel>
    <sf-tab-panel>${panel('History')}</sf-tab-panel>
  </sf-tabs>`,
};

import { html } from 'lit';

export default { title: 'Elements/sf-plot', component: 'sf-plot' };

export const Chart = {
  render:
    () => html`<sf-plot label="Local chart" columns="8" rows="6" style="max-inline-size:36rem">
    <sf-plot-point x="22" y="78" tone="caution" marker="triangle">Home</sf-plot-point>
    <sf-plot-point x="48" y="52" marker="circle">Relay 4</sf-plot-point>
    <sf-plot-point x="70" y="30" tone="secondary" marker="diamond">Survey buoy</sf-plot-point>
    <sf-plot-point x="60" y="84" tone="alert" marker="square">Hazard</sf-plot-point>
    <sf-plot-point x="15" y="20" tone="accent" marker="ring">Waypoint</sf-plot-point>
  </sf-plot>`,
};

export const Ranges = {
  render:
    () => html`<sf-plot label="Readings" x-min="-10" x-max="10" y-min="0" y-max="1" columns="10" rows="5"
    style="max-inline-size:36rem;--sf-plot-ratio:2 / 1">
    <sf-plot-point x="-6" y="0.2" marker="square">A</sf-plot-point>
    <sf-plot-point x="0" y="0.5" tone="secondary" marker="diamond">B</sf-plot-point>
    <sf-plot-point x="5" y="0.85" tone="caution" marker="triangle">C</sf-plot-point>
  </sf-plot>`,
};

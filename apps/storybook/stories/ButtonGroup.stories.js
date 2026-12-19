import { html } from 'lit';

export default { title: 'Elements/sf-button-group', component: 'sf-button-group' };

export const Vertical = {
  render: () => html`<sf-button-group label="Navigation">
    <sf-button tone="tertiary">Scan</sf-button>
    <sf-button tone="secondary">Route</sf-button>
    <sf-button tone="primary">Engage</sf-button>
    <sf-button disabled>Offline</sf-button>
    <sf-button tone="accent">Hold</sf-button>
  </sf-button-group>`,
};

export const Horizontal = {
  render: () => html`<sf-button-group label="Mode" orientation="horizontal">
    <sf-button tone="tertiary" cap="start">Manual</sf-button>
    <sf-button tone="secondary" cap="none">Assisted</sf-button>
    <sf-button tone="primary" cap="end">Automatic</sf-button>
  </sf-button-group>`,
};

// Code samples shown on the guide page.
export const frame = `<body class="sf-root">
  <sf-frame landmarks nav-label="Main">
    <h1 slot="title">Operations</h1>

    <a slot="nav" class="sf-block sf-role-tertiary" href="/helm" aria-current="page">Helm</a>
    <a slot="nav" class="sf-block sf-role-secondary" href="/sensors">Sensors</a>
    <span slot="nav" class="sf-block sf-frame__spacer sf-role-muted" aria-hidden="true"></span>
    <a slot="nav" class="sf-block sf-role-primary" href="/logs">Logs</a>

    <main>Your content goes here.</main>
  </sf-frame>
</body>`;

export const buttons = `<sf-button tone="primary">Engage</sf-button>
<sf-button tone="secondary" disabled>Hold</sf-button>

<sf-button-group label="Helm" orientation="horizontal">
  <sf-button>Scan</sf-button>
  <sf-button tone="secondary">Route</sf-button>
  <sf-button tone="primary">Engage</sf-button>
</sf-button-group>`;

export const form = `<form action="/power" method="post">
  <sf-toggle name="shields" checked>Shields</sf-toggle>
  <sf-toggle name="lights" tone="secondary">Lights</sf-toggle>
  <sf-button type="submit" tone="primary">Apply</sf-button>
  <sf-button type="reset">Reset</sf-button>
</form>`;

export const tabs = `<sf-tabs label="Sections">
  <sf-tab>Systems</sf-tab>
  <sf-tab>Sensors</sf-tab>
  <sf-tab-panel>All systems nominal.</sf-tab-panel>
  <sf-tab-panel>Twelve sensors active.</sf-tab-panel>
</sf-tabs>`;

export const tabsEvent = `document.querySelector('sf-tabs').addEventListener('sf-change', (event) => {
  console.log('Selected tab', event.detail.index);
});`;

export const panels = `<sf-panel heading="Status" collapsible>
  <sf-readout value="47" label="Systems"></sf-readout>
  <sf-readout value="1048" label="Warp field" count-up live></sf-readout>
</sf-panel>`;

export const alerts = `<sf-alert></sf-alert>
<sf-alert level="yellow"></sf-alert>
<sf-alert level="blue" pulse>Blue alert: landing stations</sf-alert>`;

export const alertFrame = `const frame = document.querySelector('sf-frame');

frame.dataset.sfAlertFrame = 'red'; // start
delete frame.dataset.sfAlertFrame; // stand down`;

export const cssOnly = `<link rel="stylesheet" href="https://unpkg.com/@sweepframe/css/dist/sweepframe.min.css" />

<body class="sf-root">
  <button class="sf-pill sf-role-primary">Engage</button>
  <a class="sf-pill sf-role-secondary" href="/sensors">Sensors</a>

  <div class="sf-bar">
    <span class="sf-bar__segment sf-role-secondary"></span>
    <span class="sf-bar__cap sf-role-secondary"></span>
  </div>
</body>`;

export const custom = `.bridge {
  --sf-color-primary: #7fd4c1;
  --sf-color-secondary: #c9b6ff;
}

sf-frame {
  --sf-frame-color: var(--sf-color-accent);
}`;

export const nested = `<body class="sf-root" data-sf-theme="relics">
  <sf-frame>
    ...
    <aside class="sf-root" data-sf-theme="qpid" data-sf-frame="narrow">
      <sf-panel heading="Science">...</sf-panel>
    </aside>
  </sf-frame>
</body>`;

export const react = `import '@sweepframe/css';
import { defineSweepframe } from '@sweepframe/elements';

defineSweepframe();

export function Helm({ onEngage }) {
  return (
    <sf-button tone="primary" onClick={onEngage}>
      Engage
    </sf-button>
  );
}`;

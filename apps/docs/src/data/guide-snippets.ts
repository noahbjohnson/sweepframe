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
import { SfButton, SfTab, SfTabPanel, SfTabs, SfToggle } from '@sweepframe/react';
import { useState } from 'react';

export function Helm() {
  const [shields, setShields] = useState(false);
  return (
    <>
      <SfToggle checked={shields} onChange={(event) => setShields(event.target.checked)}>
        Shields
      </SfToggle>
      <SfTabs label="Sections" onSfChange={(event) => console.log(event.detail.index)}>
        <SfTab>Systems</SfTab>
        <SfTab>Sensors</SfTab>
        <SfTabPanel>All systems nominal.</SfTabPanel>
        <SfTabPanel>Twelve sensors active.</SfTabPanel>
      </SfTabs>
      <SfButton tone="primary">Engage</SfButton>
    </>
  );
}`;

export const vue = `// vite.config.js
vue({
  template: {
    compilerOptions: { isCustomElement: (tag) => tag.startsWith('sf-') },
  },
});

// tsconfig.json
{ "compilerOptions": { "types": ["@sweepframe/elements/vue"] } }`;

export const vueTemplate = `<script setup>
import '@sweepframe/css';
import '@sweepframe/elements';
import { ref } from 'vue';

const shields = ref(false);
</script>

<template>
  <sf-toggle :checked="shields" @change="shields = $event.target.checked">Shields</sf-toggle>
  <sf-button tone="primary">Engage</sf-button>
</template>`;

export const svelte = `<script>
  import '@sweepframe/css';
  import '@sweepframe/elements';

  let shields = $state(false);
</script>

<sf-toggle checked={shields} onchange={(event) => (shields = event.target.checked)}>
  Shields
</sf-toggle>
<sf-tabs label="Sections" onsf-change={(event) => console.log(event.detail.index)}>
  ...
</sf-tabs>`;

export const angular = `import { Component, CUSTOM_ELEMENTS_SCHEMA, signal } from '@angular/core';
import '@sweepframe/elements';

@Component({
  selector: 'app-helm',
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  template: \`
    <sf-toggle [checked]="shields()" (change)="shields.set($event.target.checked)">
      Shields
    </sf-toggle>
    <sf-tabs label="Sections" (sf-change)="tab.set($event.detail.index)">
      ...
    </sf-tabs>
    <sf-button tone="primary" (click)="engage()">Engage</sf-button>
  \`,
})
export class HelmComponent {
  shields = signal(false);
  tab = signal(0);
  engage() {}
}`;

export const solid = `import '@sweepframe/css';
import '@sweepframe/elements';
import { createSignal } from 'solid-js';

export function Helm() {
  const [shields, setShields] = createSignal(false);
  return (
    <>
      <sf-toggle checked={shields()} onChange={(event) => setShields(event.target.checked)}>
        Shields
      </sf-toggle>
      <sf-tabs label="Sections" onSf-change={(event) => console.log(event.detail.index)}>
        ...
      </sf-tabs>
    </>
  );
}`;

export const preact = `import '@sweepframe/css';
import '@sweepframe/elements';
import { useState } from 'preact/hooks';

export function Helm() {
  const [shields, setShields] = useState(false);
  return (
    <>
      <sf-toggle checked={shields} onChange={(event) => setShields(event.target.checked)}>
        Shields
      </sf-toggle>
      <sf-tabs label="Sections" onsf-change={(event) => console.log(event.detail.index)}>
        ...
      </sf-tabs>
    </>
  );
}`;

export const viewport = `<sf-viewport grid columns="4" rows="4">
  <img src="/scan.jpg" alt="Surface scan of the northern ridge" />
  <span slot="caption">Survey log · Entry 13 · 22:15:58</span>
</sf-viewport>

<sf-viewport brackets tone="primary">
  <video src="/feed.mp4" controls></video>
</sf-viewport>`;

export const meters = `<div class="sf-meter-group">
  <sf-meter label="Deck 4" value="92" tone="alert"></sf-meter>
  <sf-meter label="Deck 5" value="48" tone="caution"></sf-meter>
  <sf-meter label="Deck 6" value="23"></sf-meter>
  <sf-meter label="Core" value="2400" max="4000" value-text="2400 K"></sf-meter>
</div>`;

export const plot = `<sf-plot label="Local chart" columns="10" rows="5">
  <sf-plot-point x="18" y="74" tone="caution" marker="triangle">Home</sf-plot-point>
  <sf-plot-point x="44" y="48">Relay 4</sf-plot-point>
  <sf-plot-point x="58" y="82" tone="alert" marker="square">Hazard</sf-plot-point>
</sf-plot>`;

export const table = `<table class="sf-table">
  <caption>Entries</caption>
  <thead>
    <tr><th>Entry</th><th class="sf-table__num">Time</th></tr>
  </thead>
  <tbody>
    <tr><td>Survey 12</td><td class="sf-table__num">21:02:10</td></tr>
    <tr aria-current="true"><td>Survey 13</td><td class="sf-table__num">22:15:58</td></tr>
    <tr class="sf-table__row--alert"><td>Survey 15</td><td class="sf-table__num">No data</td></tr>
  </tbody>
</table>`;

export const record = `<dl class="sf-fields">
  <dt>Rank</dt><dd>Lieutenant</dd>
  <dt>Assignment</dt><dd>Survey team</dd>
</dl>
<h2 class="sf-record-title">Okoro, Lt. Adaeze</h2>

<p class="sf-status sf-status--alert" role="alert">Integrity below limit</p>`;

export const dpad = `<sf-dpad label="Pan view" center-label="Reset view" repeat></sf-dpad>

<script>
  document.querySelector('sf-dpad').addEventListener('sf-move', (event) => {
    console.log(event.detail.direction); // up, down, left, right or center
  });
</script>`;

export const density = `<body class="sf-root" data-sf-density="comfortable">
  <sf-frame>
    ...
    <!-- A dense table inside a roomy page. -->
    <section data-sf-density="compact">
      <table class="sf-table">...</table>
    </section>
  </sf-frame>
</body>`;

export const quad = `<sf-quad label="Sample comparison" tone="accent" lower-tone="primary">
  <sf-viewport slot="first">...</sf-viewport>
  <span slot="first-arm" class="sf-block sf-role-tertiary">01-2422</span>

  <sf-viewport slot="second">...</sf-viewport>
  <sf-viewport slot="third">...</sf-viewport>
  <sf-viewport slot="fourth">...</sf-viewport>
</sf-quad>`;

export const radial = `<sf-radial label="Flight control">
  <sf-radial-ring>
    <sf-radial-key tone="accent">12</sf-radial-key>
    <sf-radial-key tone="primary">47</sf-radial-key>
    <sf-radial-key tone="accent">08</sf-radial-key>
    <sf-radial-key tone="primary" depth="2">31</sf-radial-key>
  </sf-radial-ring>
  <sf-radial-ring sweep="270">
    <sf-radial-key>351</sf-radial-key>
    <sf-radial-key tone="secondary">412</sf-radial-key>
    <sf-radial-key>132</sf-radial-key>
  </sf-radial-ring>
  <sf-dpad slot="center" label="Heading"></sf-dpad>
</sf-radial>`;

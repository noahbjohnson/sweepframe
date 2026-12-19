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

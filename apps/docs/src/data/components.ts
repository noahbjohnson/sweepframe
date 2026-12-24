// The component showcase: what each page demonstrates. A demo's `html` runs live on the
// page; `code` is what the reader sees, when a placeholder picture would only be noise.
import { contours, starfield, wireframe } from './placeholders';

export interface Demo {
  title: string;
  note?: string;
  html: string;
  code?: string;
}

export interface Entry {
  slug: string;
  /** The tag for an element, or the main class for a CSS-only piece. */
  name: string;
  kind: 'element' | 'class';
  group: 'Structure' | 'Controls' | 'Displays' | 'Classes';
  summary: string;
  /** Other tags documented on the same page. */
  also?: string[];
  /** Storybook story id for the "every state" link. */
  story: string;
  demos: Demo[];
}

const picture = (svg: string, alt: string) => ({
  live: svg,
  shown: `<img src="/scan.jpg" alt="${alt}" />`,
});
const ring = picture(wireframe(), 'Field drawing');
const stars = picture(starfield(), 'Forward view');
const scan = picture(contours(), 'Surface scan');

const navBlocks = `<a slot="nav" class="sf-block sf-role-tertiary" href="#helm" aria-current="page">Helm</a>
  <a slot="nav" class="sf-block sf-role-secondary" href="#sensors">Sensors</a>
  <span slot="nav" class="sf-block sf-frame__spacer sf-role-muted" aria-hidden="true"></span>
  <a slot="nav" class="sf-block sf-role-primary" href="#logs">Logs</a>`;

export const entries: Entry[] = [
  {
    slug: 'frame',
    name: 'sf-frame',
    kind: 'element',
    group: 'Structure',
    summary: 'The frame: a side arm of navigation joined by elbows to header and footer bars.',
    story: 'elements-sf-frame--default',
    demos: [
      {
        title: 'A frame',
        note: 'The title goes at the end of the header bar and the nav blocks down the side arm. One block with the spacer class takes up the leftover height.',
        html: `<sf-frame style="min-block-size:20rem">
  <h2 slot="title">Operations</h2>
  ${navBlocks}
  <p class="sf-status">Content</p>
</sf-frame>`,
      },
      {
        title: 'Collapsible',
        note: 'A button on the side arm collapses the frame to its navigation, which stays in view as a row between the bars. toggle-label names the button.',
        html: `<sf-frame collapsible toggle-label="Intro" style="min-block-size:20rem">
  <h2 slot="title">Operations</h2>
  ${navBlocks}
  <p class="sf-status">Introduction</p>
</sf-frame>`,
      },
      {
        title: 'Split into two regions',
        note: 'With split, a short upper region sits above the main one on the same side arm. Its color comes from --sf-frame-upper-color.',
        html: `<sf-frame split style="min-block-size:24rem">
  <h2 slot="title">Archive</h2>
  <span slot="upper-nav" class="sf-block sf-role-secondary">03-141</span>
  <p slot="upper" class="sf-status">Summary</p>
  ${navBlocks}
  <p class="sf-status">Main region</p>
</sf-frame>`,
      },
      {
        title: 'The narrow frame',
        html: `<sf-frame frame="narrow" style="min-block-size:18rem">
  <h2 slot="title">Systems</h2>
  ${navBlocks}
  <p class="sf-status">Content</p>
</sf-frame>`,
      },
      {
        title: 'Powering up',
        note: "reveal lights the frame's parts one after another when it first appears. The same effect is available on any container as the sf-reveal class, and sf-typed types a line in. They play once, and not at all under reduced motion. Reload the page to see it again.",
        html: `<sf-frame reveal style="min-block-size:18rem">
  <h3 slot="title">Systems</h3>
  <a slot="nav" class="sf-block sf-role-tertiary" href="#status" aria-current="page">Status</a>
  <a slot="nav" class="sf-block sf-role-secondary" href="#logs">Logs</a>
  <span slot="nav" class="sf-block sf-frame__spacer sf-role-muted" aria-hidden="true"></span>
  <p class="sf-status"><span class="sf-typed" style="--sf-typed-steps:22">All systems nominal</span></p>
  <table class="sf-table sf-table--typed">
    <tbody>
      <tr><td>Main power</td><td class="sf-table__num">100</td></tr>
      <tr><td>Auxiliary</td><td class="sf-table__num">87</td></tr>
      <tr><td>Reserve</td><td class="sf-table__num">64</td></tr>
    </tbody>
  </table>
</sf-frame>`,
      },
    ],
  },
  {
    slug: 'panel',
    name: 'sf-panel',
    kind: 'element',
    group: 'Structure',
    summary: 'A bracketed region with a heading, optionally collapsible.',
    story: 'elements-sf-panel--default',
    demos: [
      {
        title: 'Bracket on the end side',
        html: `<sf-panel heading="Primary access" side="end">
  <sf-button-group label="Access">
    <sf-button>Open</sf-button>
    <sf-button tone="secondary">Seal</sf-button>
  </sf-button-group>
</sf-panel>`,
      },
      {
        title: 'A panel',
        html: `<sf-panel heading="Status">
  <sf-readout value="47" label="Systems"></sf-readout>
</sf-panel>`,
      },
      {
        title: 'Collapsible',
        note: 'The heading becomes a button that shows and hides the body.',
        html: `<sf-panel heading="Helm" collapsible>
  <sf-button-group label="Helm">
    <sf-button tone="tertiary">Scan</sf-button>
    <sf-button tone="primary">Engage</sf-button>
  </sf-button-group>
</sf-panel>`,
      },
    ],
  },
  {
    slug: 'quad',
    name: 'sf-quad',
    kind: 'element',
    group: 'Structure',
    summary: 'Four windows, each in a small frame, with the elbows sweeping to the center.',
    story: 'elements-sf-quad--with-blocks',
    demos: [
      {
        title: 'Four windows',
        html: `<sf-quad label="Readings">
  <sf-viewport slot="first">${scan.live}</sf-viewport>
  <span slot="first-arm" class="sf-block sf-role-tertiary">01-2422</span>
  <span slot="first-arm" class="sf-block sf-role-primary">01-6886</span>
  <sf-viewport slot="second">${stars.live}</sf-viewport>
  <sf-viewport slot="third">${ring.live}</sf-viewport>
  <sf-viewport slot="fourth">${scan.live}</sf-viewport>
</sf-quad>`,
        code: `<sf-quad label="Readings">
  <sf-viewport slot="first">...</sf-viewport>
  <span slot="first-arm" class="sf-block sf-role-tertiary">01-2422</span>
  <span slot="first-arm" class="sf-block sf-role-primary">01-6886</span>
  <sf-viewport slot="second">...</sf-viewport>
  <sf-viewport slot="third">...</sf-viewport>
  <sf-viewport slot="fourth">...</sf-viewport>
</sf-quad>`,
      },
      {
        title: 'Plain',
        note: 'The minimal form: a simple cross, for the most display area.',
        html: `<sf-quad plain label="Readings">
  <sf-readout slot="first" value="47" label="Systems"></sf-readout>
  <sf-readout slot="second" value="12" label="Sensors"></sf-readout>
  <sf-readout slot="third" value="1048" label="Field"></sf-readout>
  <sf-readout slot="fourth" value="4" label="Contacts"></sf-readout>
</sf-quad>`,
      },
    ],
  },
  {
    slug: 'bar',
    name: 'sf-bar',
    kind: 'element',
    group: 'Structure',
    summary: 'A bar of segments with optional rounded caps and a title.',
    story: 'elements-sf-bar--caps',
    demos: [
      {
        title: 'Bars',
        html: `<sf-bar cap="both" tone="tertiary"><h2 slot="title">Archive</h2></sf-bar>
<sf-bar cap="end" tone="secondary">
  <span class="sf-bar__segment sf-role-secondary"></span>
  <span class="sf-bar__segment sf-bar__segment--fixed sf-role-primary"></span>
</sf-bar>`,
      },
    ],
  },
  {
    slug: 'hook',
    name: 'sf-hook',
    kind: 'element',
    group: 'Structure',
    summary:
      'An elbow that wraps content in its inner corner. Hooks sit back to back and nest to build consoles.',
    story: 'elements-sf-hook--orientations',
    demos: [
      {
        title: 'Back to back',
        note: 'Two hooks of opposite hands in a .sf-surface row. With a label, a hook is a named group and the label is printed on its arm.',
        html: `<div class="sf-surface">
  <sf-hook orientation="top-end" tone="accent" label="Sensor control">
    <div class="sf-key-grid" style="--sf-key-grid-columns:4">
      <sf-button tone="tertiary">Scan</sf-button>
      <sf-button tone="secondary">Trace</sf-button>
      <span class="sf-key-grid__number">30</span>
      <sf-button tone="tertiary">Lock</sf-button>
      <sf-button tone="secondary">Route</sf-button>
      <sf-button tone="accent">Relay</sf-button>
      <span class="sf-key-grid__number">44</span>
      <sf-button tone="secondary">Hold</sf-button>
      <sf-button tone="accent">Hail</sf-button>
      <sf-button tone="tertiary">Log</sf-button>
      <span class="sf-key-grid__number">71</span>
      <sf-button tone="accent">Send</sf-button>
    </div>
  </sf-hook>
  <sf-hook orientation="top-start" tone="secondary" label="Flight control">
    <div class="sf-key-grid" style="--sf-key-grid-columns:4">
      <span class="sf-key-grid__number">55</span>
      <sf-button tone="secondary">Vent</sf-button>
      <sf-button tone="accent">Seal</sf-button>
      <span class="sf-key-grid__number">3</span>
      <span class="sf-key-grid__number">32</span>
      <sf-button tone="accent">Trim</sf-button>
      <sf-button tone="tertiary">Bias</sf-button>
      <span class="sf-key-grid__number">12</span>
    </div>
  </sf-hook>
</div>`,
      },
      {
        title: 'Nested',
        note: 'A hook can hold another. Set --sf-hook-arm to slim the inner one.',
        html: `<sf-hook label="Primary access">
  <div style="display:grid;gap:1rem">
    <div class="sf-key-grid" style="--sf-key-grid-columns:4">
      <span class="sf-key-grid__number">55</span>
      <sf-button tone="secondary">Vent</sf-button>
      <sf-button tone="accent">Seal</sf-button>
      <span class="sf-key-grid__number">3</span>
      <span class="sf-key-grid__number">32</span>
      <sf-button tone="accent">Trim</sf-button>
      <sf-button tone="tertiary">Bias</sf-button>
      <span class="sf-key-grid__number">12</span>
    </div>
    <sf-hook orientation="bottom-end" tone="tertiary" label="Auxiliary" style="--sf-hook-arm:4rem">
      <div class="sf-key-grid" style="--sf-key-grid-columns:4">
        <sf-button tone="tertiary">Scan</sf-button>
        <sf-button tone="secondary">Trace</sf-button>
        <span class="sf-key-grid__number">30</span>
        <sf-button tone="tertiary">Lock</sf-button>
        <sf-button tone="secondary">Route</sf-button>
        <sf-button tone="accent">Relay</sf-button>
        <span class="sf-key-grid__number">44</span>
        <sf-button tone="secondary">Hold</sf-button>
        <sf-button tone="accent">Hail</sf-button>
        <sf-button tone="tertiary">Log</sf-button>
        <span class="sf-key-grid__number">71</span>
        <sf-button tone="accent">Send</sf-button>
      </div>
    </sf-hook>
  </div>
</sf-hook>`,
      },
      {
        title: 'Orientations',
        html: `<div style="display:grid;grid-template-columns:repeat(2,max-content);gap:1.5rem">
  <sf-hook orientation="top-start" label="Bank 1"><p class="sf-status">Top start</p></sf-hook>
  <sf-hook orientation="top-end" tone="secondary" label="Bank 2"><p class="sf-status">Top end</p></sf-hook>
  <sf-hook orientation="bottom-start" tone="tertiary" label="Bank 3"><p class="sf-status">Bottom start</p></sf-hook>
  <sf-hook orientation="bottom-end" tone="accent" label="Bank 4"><p class="sf-status">Bottom end</p></sf-hook>
</div>`,
      },
    ],
  },
  {
    slug: 'sweep',
    name: 'sf-sweep',
    kind: 'element',
    group: 'Structure',
    summary: 'One continuous S-shaped band joining two regions.',
    story: 'elements-sf-sweep--default',
    demos: [
      {
        title: 'Two regions, one band',
        note: 'The default slot sits under the top bar and the second slot sits over the bottom bar. With a label, the two regions are one named group.',
        html: `<sf-sweep label="Operations">
  <div class="sf-key-grid" style="--sf-key-grid-columns:3">
    <sf-button>Scan</sf-button>
    <sf-button tone="secondary">Trace</sf-button>
    <span class="sf-key-grid__number">30</span>
    <sf-button tone="accent">Route</sf-button>
    <sf-button>Relay</sf-button>
    <span class="sf-key-grid__number">44</span>
  </div>
  <div slot="second" class="sf-key-grid" style="--sf-key-grid-columns:3">
    <span class="sf-key-grid__number">55</span>
    <sf-button tone="secondary">Vent</sf-button>
    <sf-button tone="accent">Seal</sf-button>
    <span class="sf-key-grid__number">32</span>
    <sf-button>Trim</sf-button>
    <sf-button tone="secondary">Bias</sf-button>
  </div>
</sf-sweep>`,
      },
      {
        title: 'Flipped',
        note: 'flip mirrors the band. --sf-sweep-arm sets the width of the shared arm.',
        html: `<sf-sweep flip tone="secondary" style="--sf-sweep-arm:4rem">
  <p class="sf-status">First region</p>
  <p slot="second" class="sf-status">Second region</p>
</sf-sweep>`,
      },
    ],
  },
  {
    slug: 'elbow',
    name: 'sf-elbow',
    kind: 'element',
    group: 'Structure',
    summary: 'A single elbow, in any of four orientations.',
    story: 'elements-sf-elbow--orientations',
    demos: [
      {
        title: 'Orientations',
        note: 'An elbow fills its box, so the box sets how long the arms are.',
        html: `<div style="display:grid;grid-template-columns:repeat(2,minmax(0,14rem));gap:1rem">
  <sf-elbow orientation="top-start" style="block-size:7rem"></sf-elbow>
  <sf-elbow orientation="top-end" tone="secondary" style="block-size:7rem"></sf-elbow>
  <sf-elbow orientation="bottom-start" tone="tertiary" style="block-size:7rem"></sf-elbow>
  <sf-elbow orientation="bottom-end" tone="accent" style="block-size:7rem"></sf-elbow>
</div>`,
      },
    ],
  },
  {
    slug: 'button',
    name: 'sf-button',
    kind: 'element',
    group: 'Controls',
    summary: 'A pill button in any role color, usable in forms.',
    story: 'elements-sf-button--tones',
    demos: [
      {
        title: 'Tones',
        html: `<sf-button tone="primary">Primary</sf-button>
<sf-button tone="secondary">Secondary</sf-button>
<sf-button tone="tertiary">Tertiary</sf-button>
<sf-button tone="accent">Accent</sf-button>
<sf-button tone="neutral">Neutral</sf-button>
<sf-button tone="caution">Caution</sf-button>
<sf-button tone="alert">Alert</sf-button>`,
      },
      {
        title: 'Caps and disabled',
        note: 'The cap sets which ends are round, so buttons can sit flush against a neighbor.',
        html: `<sf-button cap="start">Start</sf-button>
<sf-button cap="none" tone="secondary">None</sf-button>
<sf-button cap="end" tone="tertiary">End</sf-button>
<sf-button disabled>Disabled</sf-button>`,
      },
    ],
  },
  {
    slug: 'button-group',
    name: 'sf-button-group',
    kind: 'element',
    group: 'Controls',
    summary: 'A toolbar of buttons with one tab stop and arrow keys.',
    story: 'elements-sf-button-group--vertical',
    demos: [
      {
        title: 'Vertical and horizontal',
        note: 'Tab moves into the group once; the arrow keys move between its buttons.',
        html: `<sf-button-group label="Helm">
  <sf-button tone="tertiary">Scan</sf-button>
  <sf-button tone="secondary">Route</sf-button>
  <sf-button tone="primary">Engage</sf-button>
</sf-button-group>
<sf-button-group label="View" orientation="horizontal">
  <sf-button>Chart</sf-button>
  <sf-button tone="secondary">Table</sf-button>
  <sf-button tone="tertiary">Log</sf-button>
</sf-button-group>`,
      },
    ],
  },
  {
    slug: 'toggle',
    name: 'sf-toggle',
    kind: 'element',
    group: 'Controls',
    summary: 'A switch that shows its state in words as well as shape.',
    story: 'elements-sf-toggle--states',
    demos: [
      {
        title: 'States',
        html: `<sf-toggle checked>Shields</sf-toggle>
<sf-toggle tone="secondary">Lights</sf-toggle>
<sf-toggle checked on-label="Open" off-label="Shut" tone="tertiary">Bay doors</sf-toggle>
<sf-toggle disabled>Locked</sf-toggle>`,
      },
    ],
  },
  {
    slug: 'tabs',
    name: 'sf-tabs',
    kind: 'element',
    group: 'Controls',
    also: ['sf-tab', 'sf-tab-panel'],
    summary: 'Tabs and their panels, following the ARIA tabs pattern.',
    story: 'elements-sf-tabs--horizontal',
    demos: [
      {
        title: 'Vertical',
        html: `<sf-tabs label="Sections">
  <sf-tab>Systems</sf-tab>
  <sf-tab>Sensors</sf-tab>
  <sf-tab>Logs</sf-tab>
  <sf-tab-panel><p class="sf-status">All systems nominal</p></sf-tab-panel>
  <sf-tab-panel><p class="sf-status">Twelve sensors active</p></sf-tab-panel>
  <sf-tab-panel><p class="sf-status">No new entries</p></sf-tab-panel>
</sf-tabs>`,
      },
      {
        title: 'Horizontal',
        html: `<sf-tabs label="Views" orientation="horizontal">
  <sf-tab>Chart</sf-tab>
  <sf-tab>Table</sf-tab>
  <sf-tab-panel><p class="sf-status">Chart view</p></sf-tab-panel>
  <sf-tab-panel><p class="sf-status">Table view</p></sf-tab-panel>
</sf-tabs>`,
      },
    ],
  },
  {
    slug: 'dpad',
    name: 'sf-dpad',
    kind: 'element',
    group: 'Controls',
    summary: 'A round direction pad of four arrow keys around an optional center key.',
    story: 'elements-sf-dpad--steering',
    demos: [
      {
        title: 'Pads',
        note: 'While focus is on a pad, the keyboard arrow keys press the matching direction.',
        html: `<sf-dpad label="Pan"></sf-dpad>
<sf-dpad label="Heading" center-label="Hold position" tone="secondary"></sf-dpad>
<sf-dpad label="Locked" disabled></sf-dpad>`,
      },
    ],
  },
  {
    slug: 'radial',
    name: 'sf-radial',
    kind: 'element',
    group: 'Controls',
    summary: 'A dial of wedge-shaped keys in rings around a hub, which can hold a direction pad.',
    also: ['sf-radial-ring', 'sf-radial-key'],
    story: 'elements-sf-radial--default',
    demos: [
      {
        title: 'Rings around a pad',
        note: 'The dial is one tab stop. Left and Right move along a ring, Up and Down move between rings, and Enter or Space presses the key.',
        html: `<sf-radial label="Flight control">
  <sf-radial-ring>
    <sf-radial-key tone="accent">12</sf-radial-key>
    <sf-radial-key tone="primary">47</sf-radial-key>
    <sf-radial-key tone="accent">08</sf-radial-key>
    <sf-radial-key tone="primary">31</sf-radial-key>
    <sf-radial-key tone="accent">26</sf-radial-key>
    <sf-radial-key tone="primary">90</sf-radial-key>
  </sf-radial-ring>
  <sf-radial-ring start="-20">
    <sf-radial-key>351</sf-radial-key>
    <sf-radial-key tone="secondary">412</sf-radial-key>
    <sf-radial-key>132</sf-radial-key>
    <sf-radial-key tone="accent">874</sf-radial-key>
    <sf-radial-key>205</sf-radial-key>
    <sf-radial-key tone="secondary">633</sf-radial-key>
    <sf-radial-key>079</sf-radial-key>
  </sf-radial-ring>
  <sf-dpad slot="center" label="Heading" center-label="Hold heading" tone="primary"></sf-dpad>
</sf-radial>`,
      },
      {
        title: 'Fanned',
        note: 'A key reaches outward across several rings with depth, and a ring can sweep only part of the circle.',
        html: `<sf-radial label="Mode select" hub="0.3" style="--sf-radial-size:24rem">
  <sf-radial-ring>
    <sf-radial-key tone="accent">331</sf-radial-key>
    <sf-radial-key tone="secondary">840</sf-radial-key>
    <sf-radial-key tone="accent">08</sf-radial-key>
    <sf-radial-key tone="secondary">665</sf-radial-key>
  </sf-radial-ring>
  <sf-radial-ring>
    <sf-radial-key>12</sf-radial-key>
    <sf-radial-key tone="primary" label="End program">End</sf-radial-key>
    <sf-radial-key>154</sf-radial-key>
    <sf-radial-key tone="secondary">979</sf-radial-key>
    <sf-radial-key tone="accent" depth="2">70</sf-radial-key>
    <sf-radial-key tone="secondary" depth="3" span="1.5" label="Sensor sweep">Sweep</sf-radial-key>
    <sf-radial-key depth="2">59</sf-radial-key>
    <sf-radial-key tone="primary" depth="3" span="1.5">120</sf-radial-key>
  </sf-radial-ring>
  <sf-radial-ring start="20" sweep="130">
    <sf-radial-key tone="secondary" span="2">700</sf-radial-key>
    <sf-radial-key>200</sf-radial-key>
    <sf-radial-key tone="accent">640</sf-radial-key>
  </sf-radial-ring>
  <sf-dpad slot="center" label="Step"></sf-dpad>
</sf-radial>`,
      },
      {
        title: 'Arcs, gaps and uneven keys',
        note: 'A ring with a sweep under 360 makes an arc. A blank key leaves a gap, and span sets how much of the ring a key takes.',
        html: `<sf-radial label="Power level" hub="0.35" style="--sf-radial-size:16rem">
  <sf-radial-ring start="-90" sweep="180">
    <sf-radial-key>Low</sf-radial-key>
    <sf-radial-key tone="secondary">Mid</sf-radial-key>
    <sf-radial-key tone="accent">High</sf-radial-key>
    <sf-radial-key tone="primary">Max</sf-radial-key>
  </sf-radial-ring>
  <sf-radial-ring start="-90" sweep="180">
    <sf-radial-key tone="secondary">10</sf-radial-key>
    <sf-radial-key tone="accent">20</sf-radial-key>
    <sf-radial-key tone="primary">30</sf-radial-key>
    <sf-radial-key>40</sf-radial-key>
    <sf-radial-key tone="secondary">50</sf-radial-key>
    <sf-radial-key tone="accent">60</sf-radial-key>
  </sf-radial-ring>
</sf-radial>
<sf-radial label="Bays" hub="0.45" style="--sf-radial-size:14rem">
  <sf-radial-ring>
    <sf-radial-key>1</sf-radial-key>
    <sf-radial-key blank></sf-radial-key>
    <sf-radial-key tone="secondary">2</sf-radial-key>
    <sf-radial-key tone="accent">3</sf-radial-key>
    <sf-radial-key blank span="2"></sf-radial-key>
    <sf-radial-key tone="primary">4</sf-radial-key>
  </sf-radial-ring>
</sf-radial>
<sf-radial label="Feeds" hub="0.45" style="--sf-radial-size:14rem">
  <sf-radial-ring>
    <sf-radial-key tone="accent" span="4">Main</sf-radial-key>
    <sf-radial-key>A</sf-radial-key>
    <sf-radial-key tone="secondary">B</sf-radial-key>
    <sf-radial-key tone="primary" span="2">Aux</sf-radial-key>
  </sf-radial-ring>
</sf-radial>`,
      },
      {
        title: 'Words, more rings and other hubs',
        note: 'Text on a key is one line and is not shrunk to fit, so keep it short. A label can give a fuller name, and should include the words shown on the key. The hub can hold a button or a readout, or be left out with hub="0".',
        html: `<sf-radial label="Weapons" hub="0.5" style="--sf-radial-size:15rem">
  <sf-radial-ring start="-45">
    <sf-radial-key>Fore</sf-radial-key>
    <sf-radial-key label="Star side" tone="secondary">Star</sf-radial-key>
    <sf-radial-key tone="accent">Aft</sf-radial-key>
    <sf-radial-key label="Port side" tone="primary">Port</sf-radial-key>
  </sf-radial-ring>
  <sf-button slot="center" tone="primary">Fire</sf-button>
</sf-radial>
<sf-radial label="Sections" hub="0.2" style="--sf-radial-size:15rem">
  <sf-radial-ring>
    <sf-radial-key>1</sf-radial-key>
    <sf-radial-key tone="secondary">2</sf-radial-key>
    <sf-radial-key tone="accent">3</sf-radial-key>
  </sf-radial-ring>
  <sf-radial-ring>
    <sf-radial-key tone="secondary">4</sf-radial-key>
    <sf-radial-key tone="accent">5</sf-radial-key>
    <sf-radial-key tone="primary">6</sf-radial-key>
    <sf-radial-key>7</sf-radial-key>
    <sf-radial-key tone="secondary">8</sf-radial-key>
  </sf-radial-ring>
  <sf-radial-ring>
    <sf-radial-key tone="accent">9</sf-radial-key>
    <sf-radial-key tone="primary">10</sf-radial-key>
    <sf-radial-key>11</sf-radial-key>
    <sf-radial-key tone="secondary">12</sf-radial-key>
    <sf-radial-key tone="accent">13</sf-radial-key>
    <sf-radial-key tone="primary">14</sf-radial-key>
    <sf-radial-key>15</sf-radial-key>
    <sf-radial-key tone="secondary">16</sf-radial-key>
  </sf-radial-ring>
</sf-radial>
<sf-radial label="Compass" hub="0" style="--sf-radial-size:12rem">
  <sf-radial-ring start="-45">
    <sf-radial-key label="North">N</sf-radial-key>
    <sf-radial-key label="East" tone="secondary">E</sf-radial-key>
    <sf-radial-key label="South" tone="accent">S</sf-radial-key>
    <sf-radial-key label="West" tone="primary">W</sf-radial-key>
  </sf-radial-ring>
</sf-radial>`,
      },
      {
        title: 'Choosing one',
        note: 'The dial reports the key that was pressed with sf-select. The page marks the chosen key selected, which shows as small corner brackets as well as a lighter fill.',
        html: `<sf-radial id="docs-bearing" label="Bearing" hub="0.45" style="--sf-radial-size:18rem">
  <sf-radial-ring start="-22.5">
    <sf-radial-key label="Bearing 000" selected>000</sf-radial-key>
    <sf-radial-key label="Bearing 045" tone="secondary">045</sf-radial-key>
    <sf-radial-key label="Bearing 090">090</sf-radial-key>
    <sf-radial-key label="Bearing 135" tone="secondary">135</sf-radial-key>
    <sf-radial-key label="Bearing 180">180</sf-radial-key>
    <sf-radial-key label="Bearing 225" tone="secondary" disabled>225</sf-radial-key>
    <sf-radial-key label="Bearing 270">270</sf-radial-key>
    <sf-radial-key label="Bearing 315" tone="secondary">315</sf-radial-key>
  </sf-radial-ring>
  <sf-readout slot="center" value="000" label="Bearing" live></sf-readout>
</sf-radial>
<script>
  document.getElementById('docs-bearing').addEventListener('sf-select', (event) => {
    for (const key of event.currentTarget.querySelectorAll('sf-radial-key')) {
      key.toggleAttribute('selected', key === event.detail.key);
    }
    event.currentTarget.querySelector('sf-readout').value = event.detail.value;
  });
</script>`,
      },
    ],
  },
  {
    slug: 'viewport',
    name: 'sf-viewport',
    kind: 'element',
    group: 'Displays',
    summary: 'A window for a picture, video or drawing, with a caption and an optional grid.',
    story: 'elements-sf-viewport--default',
    demos: [
      {
        title: 'With a caption',
        html: `<sf-viewport>
  ${stars.live}
  <span slot="caption">Forward view · 17:16:07</span>
</sf-viewport>`,
        code: `<sf-viewport>
  ${stars.shown}
  <span slot="caption">Forward view · 17:16:07</span>
</sf-viewport>`,
      },
      {
        title: 'Brackets and a grid',
        html: `<sf-viewport brackets tone="primary">${ring.live}</sf-viewport>
<sf-viewport grid columns="4" rows="3">${scan.live}</sf-viewport>`,
        code: `<sf-viewport brackets tone="primary">${ring.shown}</sf-viewport>
<sf-viewport grid columns="4" rows="3">${scan.shown}</sf-viewport>`,
      },
      {
        title: 'Scanning',
        note: 'scan draws a line that travels down the window, over and over. It is not drawn for anyone who asks for reduced motion.',
        html: `<sf-viewport scan style="max-inline-size:24rem">
  ${stars.live}
  <span slot="caption">Scanning</span>
</sf-viewport>`,
        code: `<sf-viewport scan>
  ${stars.shown}
  <span slot="caption">Scanning</span>
</sf-viewport>`,
      },
    ],
  },
  {
    slug: 'callout',
    name: 'sf-callout',
    kind: 'element',
    group: 'Displays',
    summary: 'A label joined to a point on a picture by a leader line.',
    story: 'elements-sf-viewport--callouts',
    demos: [
      {
        title: 'Callouts on a viewport',
        note: 'Each callout takes the point as x and y, from 0 to 100. The leader can run to either side, above or below.',
        html: `<sf-viewport>
  ${ring.live}
  <sf-callout slot="overlay" x="62" y="36" tone="alert">Section 342</sf-callout>
  <sf-callout slot="overlay" x="30" y="40" side="start">Outer ring</sf-callout>
  <sf-callout slot="overlay" x="50" y="50" below tone="primary">Core</sf-callout>
</sf-viewport>`,
        code: `<sf-viewport>
  ${ring.shown}
  <sf-callout slot="overlay" x="62" y="36" tone="alert">Section 342</sf-callout>
  <sf-callout slot="overlay" x="30" y="40" side="start">Outer ring</sf-callout>
  <sf-callout slot="overlay" x="50" y="50" below tone="primary">Core</sf-callout>
</sf-viewport>`,
      },
    ],
  },
  {
    slug: 'readout',
    name: 'sf-readout',
    kind: 'element',
    group: 'Displays',
    summary: 'A number in large figures that can count up to a new value.',
    story: 'elements-sf-readout--values',
    demos: [
      {
        title: 'Readouts',
        html: `<sf-readout value="47" label="Systems"></sf-readout>
<sf-readout value="12" label="Sensors" digits="4"></sf-readout>
<sf-readout value="1048" label="Field" count-up></sf-readout>`,
      },
    ],
  },
  {
    slug: 'meter',
    name: 'sf-meter',
    kind: 'element',
    group: 'Displays',
    summary: 'A value as a bar on a ruled track; several make a bar chart.',
    story: 'elements-sf-meter--group',
    demos: [
      {
        title: 'A bar chart',
        note: 'Meters inside an element with the sf-meter-group class share one label column and one scale.',
        html: `<div class="sf-meter-group">
  <sf-meter label="Deck 4" value="92" tone="alert"></sf-meter>
  <sf-meter label="Deck 5" value="48" tone="caution"></sf-meter>
  <sf-meter label="Deck 6" value="23"></sf-meter>
  <sf-meter label="Core" value="2400" max="4000" value-text="2400 K" tone="secondary"></sf-meter>
</div>`,
      },
    ],
  },
  {
    slug: 'plot',
    name: 'sf-plot',
    kind: 'element',
    group: 'Displays',
    also: ['sf-plot-point'],
    summary: 'A ruled field with labeled points placed by coordinates.',
    story: 'elements-sf-plot--chart',
    demos: [
      {
        title: 'A chart',
        note: 'Each point has a marker shape as well as a color, and screen readers get the plot as a list.',
        html: `<sf-plot label="Local chart" columns="10" rows="5" style="--sf-plot-ratio:2 / 1">
  <sf-plot-point x="18" y="74" tone="caution" marker="triangle">Home</sf-plot-point>
  <sf-plot-point x="44" y="48">Relay 4</sf-plot-point>
  <sf-plot-point x="68" y="26" tone="secondary" marker="diamond">Survey buoy</sf-plot-point>
  <sf-plot-point x="58" y="82" tone="alert" marker="square">Hazard</sf-plot-point>
</sf-plot>`,
      },
      {
        title: 'With a turning beam',
        note: 'sweep draws a beam that turns about the center. It is decoration: the points do not depend on it.',
        html: `<sf-plot label="Contacts" sweep columns="6" rows="6" style="--sf-plot-ratio:1;max-inline-size:20rem">
  <sf-plot-point x="30" y="70">Relay</sf-plot-point>
  <sf-plot-point x="68" y="34" tone="alert" marker="square">Hazard</sf-plot-point>
</sf-plot>`,
      },
    ],
  },
  {
    slug: 'alert',
    name: 'sf-alert',
    kind: 'element',
    group: 'Displays',
    summary: 'Red, yellow and blue alert banners with a pattern for each level.',
    story: 'elements-sf-alert--levels',
    demos: [
      {
        title: 'Levels',
        html: `<sf-alert></sf-alert>
<sf-alert level="yellow"></sf-alert>
<sf-alert level="blue">Blue alert: landing stations</sf-alert>`,
      },
    ],
  },
  {
    slug: 'data-cascade',
    name: 'sf-data-cascade',
    kind: 'element',
    group: 'Displays',
    summary: 'Decorative columns of numerals that keep changing.',
    story: 'elements-sf-data-cascade--cascade',
    demos: [
      {
        title: 'A cascade',
        note: 'It keeps changing for as long as it is shown. It is decoration and hidden from screen readers, and it never moves for anyone who asks for reduced motion.',
        html: `<sf-data-cascade columns="8" rows="5" seed="47"></sf-data-cascade>`,
      },
      {
        title: 'With a pause control',
        note: 'Set paused to hold it still. The Motion setting at the top of this page pauses it too, through data-sf-motion.',
        html: `<sf-data-cascade id="docs-cascade" columns="8" rows="5" seed="12"></sf-data-cascade>
<sf-toggle id="docs-cascade-run" checked>Running</sf-toggle>
<script>
  document.getElementById('docs-cascade-run').addEventListener('change', (event) => {
    document.getElementById('docs-cascade').paused = !event.currentTarget.checked;
  });
</script>`,
      },
      {
        title: 'Settling',
        note: 'settle makes it stop by itself after five seconds.',
        html: `<sf-data-cascade columns="8" rows="5" seed="5" settle></sf-data-cascade>`,
      },
    ],
  },
  {
    slug: 'table',
    name: '.sf-table',
    kind: 'class',
    group: 'Classes',
    summary: 'A native table as columns of caps text, with current and alert rows.',
    story: 'css-content--table',
    demos: [
      {
        title: 'A table',
        html: `<table class="sf-table">
  <caption>Entries</caption>
  <thead>
    <tr><th>Entry</th><th>Author</th><th class="sf-table__num">Time</th></tr>
  </thead>
  <tbody>
    <tr><td>Survey 12</td><td>A. Okoro</td><td class="sf-table__num">21:02:10</td></tr>
    <tr aria-current="true"><td>Survey 13</td><td>M. Lindqvist</td><td class="sf-table__num">22:15:58</td></tr>
    <tr class="sf-table__row--alert"><td>Survey 15</td><td>T. Nakamura</td><td class="sf-table__num">No data</td></tr>
  </tbody>
</table>`,
      },
    ],
  },
  {
    slug: 'fields',
    name: '.sf-fields',
    kind: 'class',
    group: 'Classes',
    summary: 'A record: label and value pairs, a title, and a status line.',
    story: 'css-content--fields',
    demos: [
      {
        title: 'A record',
        html: `<dl class="sf-fields">
  <dt>Rank</dt><dd>Lieutenant</dd>
  <dt>Assignment</dt><dd>Survey team</dd>
  <dt>Joined</dt><dd>2361</dd>
</dl>
<h2 class="sf-record-title">Okoro, Lt. Adaeze</h2>`,
      },
      {
        title: 'Status lines',
        html: `<p class="sf-status">Search in progress</p>
<p class="sf-status sf-status--caution">Simulation ended</p>
<p class="sf-status sf-status--alert">Integrity below limit</p>`,
      },
    ],
  },
  {
    slug: 'strip',
    name: '.sf-strip',
    kind: 'class',
    group: 'Classes',
    summary: 'The strip of blocks and large numerals that sits under a display.',
    story: 'compositions-displays--two-region',
    demos: [
      {
        title: 'A status strip',
        html: `<div class="sf-strip-stack">
  <div class="sf-strip">
    <span class="sf-strip__block sf-role-accent">RG 137</span>
    <span class="sf-strip__block sf-role-caution">AN 805</span>
    <span class="sf-strip__value">00</span>
    <span class="sf-strip__value">30040</span>
    <span class="sf-strip__block sf-role-accent">CA 115</span>
  </div>
  <div class="sf-strip">
    <span class="sf-strip__block sf-strip__block--wide sf-role-tertiary">RI 715</span>
    <span class="sf-strip__value">80</span>
    <span class="sf-strip__value">8692015</span>
    <span class="sf-strip__block sf-strip__block--cap sf-role-tertiary" aria-hidden="true"></span>
  </div>
</div>`,
      },
      {
        title: 'Chasing, with a blinking status',
        note: 'sf-strip--chase lights the blocks one after another, and sf-status--blink fades a status line in and out. Both loop, and both stop under reduced motion or inside data-sf-motion="paused".',
        html: `<div class="sf-strip sf-strip--chase">
  <span class="sf-strip__block sf-role-accent">RG 137</span>
  <span class="sf-strip__block sf-role-tertiary">HE 214</span>
  <span class="sf-strip__block sf-role-secondary">AN 805</span>
  <span class="sf-strip__block sf-role-accent">CA 115</span>
  <span class="sf-strip__block sf-role-tertiary">RI 715</span>
</div>
<p class="sf-status sf-status--caution sf-status--blink">Stand by</p>`,
      },
    ],
  },
  {
    slug: 'key-grid',
    name: '.sf-key-grid',
    kind: 'class',
    group: 'Classes',
    summary: 'A bank of short pills with large numerals set among them.',
    story: 'elements-sf-hook--key-grid',
    demos: [
      {
        title: 'A bank of keys',
        note: 'Each child takes one cell: a button, a numeral, or an empty element for a gap. Set the number of columns with --sf-key-grid-columns.',
        html: `<div class="sf-key-grid" style="--sf-key-grid-columns:4">
  <sf-button tone="tertiary">Scan</sf-button>
  <sf-button tone="secondary">Trace</sf-button>
  <span class="sf-key-grid__number">30</span>
  <sf-button tone="tertiary">Lock</sf-button>
  <sf-button tone="secondary">Route</sf-button>
  <sf-button tone="accent">Relay</sf-button>
  <span class="sf-key-grid__number">44</span>
  <sf-button tone="secondary">Hold</sf-button>
  <sf-button tone="accent">Hail</sf-button>
  <sf-button tone="tertiary">Log</sf-button>
  <span class="sf-key-grid__number">71</span>
  <sf-button tone="accent">Send</sf-button>
</div>`,
      },
    ],
  },
  {
    slug: 'keys',
    name: '.sf-keys',
    kind: 'class',
    group: 'Classes',
    summary: 'A numbered key column, for menus and option lists.',
    story: 'compositions-displays--menu',
    demos: [
      {
        title: 'Numbered keys',
        html: `<ol class="sf-keys">
  <li><span class="sf-keys__number">51</span><sf-button tone="secondary">Orders</sf-button></li>
  <li><span class="sf-keys__number">47</span><sf-button tone="tertiary">Charts</sf-button></li>
  <li><span class="sf-keys__number">3</span><sf-button tone="primary">Logs</sf-button></li>
</ol>`,
      },
    ],
  },
  {
    slug: 'wall',
    name: '.sf-wall',
    kind: 'class',
    group: 'Classes',
    summary: 'Several panels side by side between two shared bars.',
    story: 'compositions-displays--wall',
    demos: [
      {
        title: 'A wall display',
        html: `<div class="sf-wall">
  <div class="sf-wall__bar" aria-hidden="true"><span></span><span class="sf-role-secondary"></span></div>
  <div class="sf-wall__panels">
    <section class="sf-wall__panel">
      <h2 class="sf-wall__heading">Power</h2>
      <sf-meter label="Main" value="88"></sf-meter>
    </section>
    <section class="sf-wall__panel" style="--sf-wall-color:var(--sf-color-tertiary)">
      <h2 class="sf-wall__heading">Readings</h2>
      <sf-readout value="47" label="Systems"></sf-readout>
    </section>
  </div>
  <div class="sf-wall__bar" aria-hidden="true"><span class="sf-role-secondary"></span><span></span></div>
</div>`,
      },
    ],
  },
];

export const groups = ['Structure', 'Controls', 'Displays', 'Classes'] as const;

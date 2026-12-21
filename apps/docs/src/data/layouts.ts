// Full layouts shown live on the Layouts page. Every picture is a generated placeholder.
import { contours, plan, portrait, starfield, trace, wireframe } from './placeholders';

export interface Layout {
  slug: string;
  title: string;
  summary: string;
  html: string;
}

const nav = (items: ([string, string, boolean?] | null)[]) =>
  items
    .map((item, i) =>
      item
        ? `<a slot="nav" class="sf-block ${item[1]}" href="#${i}"${item[2] ? ' aria-current="page"' : ''}>${item[0]}</a>`
        : '<span slot="nav" class="sf-block sf-frame__spacer sf-role-muted" aria-hidden="true"></span>',
    )
    .join('\n  ');

const strip = `<div class="sf-strip-stack">
  <div class="sf-strip">
    <span class="sf-strip__block sf-role-accent">RG 137</span>
    <span class="sf-strip__block sf-role-accent">HE 214</span>
    <span class="sf-strip__block sf-role-caution">AN 805</span>
    <span class="sf-strip__value">00</span>
    <span class="sf-strip__value">30040</span>
    <span class="sf-strip__block sf-role-accent">CA 115</span>
  </div>
  <div class="sf-strip">
    <span class="sf-strip__block sf-strip__block--wide sf-role-tertiary">RI 715</span>
    <span class="sf-strip__value">80</span>
    <span class="sf-strip__value">8692015</span>
    <span class="sf-strip__block sf-role-caution">RB 114</span>
    <span class="sf-strip__block sf-strip__block--cap sf-role-tertiary" aria-hidden="true"></span>
  </div>
</div>`;

export const layouts: Layout[] = [
  {
    slug: 'console',
    title: 'Console',
    summary: 'A frame of panels: grouped buttons, readouts and switches.',
    html: `<sf-frame style="min-block-size:26rem">
  <h3 slot="title">Operations</h3>
  ${nav([['Helm', 'sf-role-tertiary', true], ['Sensors', 'sf-role-secondary'], null, ['Logs', 'sf-role-primary']])}
  <div style="display:flex;flex-wrap:wrap;gap:2rem;align-items:flex-start">
    <sf-panel heading="Helm" collapsible>
      <sf-button-group label="Helm">
        <sf-button tone="tertiary">Scan</sf-button>
        <sf-button tone="secondary">Route</sf-button>
        <sf-button tone="primary">Engage</sf-button>
      </sf-button-group>
    </sf-panel>
    <sf-panel heading="Status">
      <sf-readout value="47" label="Systems"></sf-readout>
      <sf-readout value="12" label="Sensors"></sf-readout>
    </sf-panel>
    <sf-panel heading="Power">
      <div style="display:grid;gap:var(--sf-segment-gap);inline-size:12rem">
        <sf-toggle checked>Shields</sf-toggle>
        <sf-toggle tone="secondary">Lights</sf-toggle>
      </div>
    </sf-panel>
  </div>
</sf-frame>`,
  },
  {
    slug: 'two-region',
    title: 'Two regions with a status strip',
    summary:
      'A summary above, the work below, callouts on the drawing, and the strip of blocks and numerals beneath.',
    html: `<sf-frame split style="min-block-size:32rem">
  <h3 slot="title">Archive 40274</h3>
  <span slot="upper-nav" class="sf-block sf-role-secondary">03-141</span>
  <span slot="upper-nav" class="sf-block sf-role-tertiary">04-107</span>
  <div slot="upper" style="display:flex;gap:2rem;justify-content:space-between;flex-wrap:wrap">
    <sf-data-cascade columns="8" rows="3" seed="40274"></sf-data-cascade>
    <dl class="sf-fields"><dt>Source</dt><dd>Survey team</dd><dt>Entries</dt><dd>16</dd></dl>
  </div>
  ${nav([['Scan', 'sf-role-primary', true], ['Logs', 'sf-role-tertiary'], null])}
  <div style="display:grid;gap:1rem">
    <sf-viewport style="max-inline-size:30rem;--sf-viewport-ratio:2 / 1">
      ${wireframe('Placeholder: field drawing')}
      <sf-callout slot="overlay" x="62" y="38" tone="alert">Section 342</sf-callout>
      <sf-callout slot="overlay" x="36" y="64" side="start" below>Core</sf-callout>
    </sf-viewport>
    <p class="sf-status sf-status--alert sf-status--end">Integrity below limit</p>
  </div>
</sf-frame>
${strip}`,
  },
  {
    slug: 'four-up',
    title: 'Four-up comparison',
    summary: 'Four windows with their elbows sweeping to the center.',
    html: `<sf-quad label="Samples" tone="accent" lower-tone="primary">
  <sf-viewport slot="first">${contours(3, 'Placeholder: sample one')}<span slot="caption">Sample 1</span></sf-viewport>
  <span slot="first-arm" class="sf-block sf-role-muted">01-8485</span>
  <span slot="first-arm" class="sf-block sf-role-tertiary">01-2422</span>
  <sf-viewport slot="second">${contours(8, 'Placeholder: sample two')}<span slot="caption">Sample 2</span></sf-viewport>
  <span slot="second-arm" class="sf-block sf-role-muted">02-8485</span>
  <span slot="second-arm" class="sf-block sf-role-tertiary">02-2422</span>
  <sf-viewport slot="third">${trace(5, 'Placeholder: sample three')}<span slot="caption">Sample 3</span></sf-viewport>
  <span slot="third-arm" class="sf-block sf-role-tertiary">03-2422</span>
  <span slot="third-arm" class="sf-block sf-role-muted">03-8485</span>
  <sf-viewport slot="fourth">${plan(11, 'Placeholder: sample four')}<span slot="caption">Sample 4</span></sf-viewport>
  <span slot="fourth-arm" class="sf-block sf-role-tertiary">04-2422</span>
  <span slot="fourth-arm" class="sf-block sf-role-muted">04-8485</span>
</sf-quad>`,
  },
  {
    slug: 'record',
    title: 'Record card',
    summary: 'A field list, a portrait and the subject\u2019s name.',
    html: `<sf-frame style="min-block-size:26rem">
  <h3 slot="title">Crew records</h3>
  ${nav([['Search', 'sf-role-tertiary'], ['Record', 'sf-role-secondary', true], null])}
  <article style="display:grid;gap:1.5rem">
    <div style="display:grid;grid-template-columns:minmax(0,1fr) 8rem;gap:2rem;align-items:start">
      <dl class="sf-fields">
        <dt>Rank</dt><dd>Lieutenant</dd>
        <dt>Assignment</dt><dd>Survey team, science division</dd>
        <dt>Born</dt><dd>12 March 2339</dd>
        <dt>Place of birth</dt><dd>Tycho City, Luna</dd>
        <dt>Field of study</dt><dd>Planetary geology</dd>
      </dl>
      <sf-viewport style="--sf-viewport-ratio:4 / 5">${portrait()}</sf-viewport>
    </div>
    <h4 class="sf-record-title">Okoro, Lt. Adaeze</h4>
  </article>
</sf-frame>`,
  },
  {
    slug: 'sensor-log',
    title: 'Sensor log',
    summary: 'A recorded picture with a reference grid, beside the entries it came from.',
    html: `<sf-frame style="min-block-size:26rem">
  <h3 slot="title">Sensor log</h3>
  ${nav([['Logs', 'sf-role-tertiary', true], ['Compare', 'sf-role-secondary'], null])}
  <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(16rem,100%),1fr));gap:2rem;align-items:start">
    <sf-viewport grid columns="4" rows="4">
      ${starfield(21, 'Placeholder: recorded picture')}
      <span slot="caption">Survey team sensor log<br />Entry 13 · 22:15:58</span>
    </sf-viewport>
    <table class="sf-table">
      <caption>Entries</caption>
      <thead><tr><th>Entry</th><th class="sf-table__num">Time</th></tr></thead>
      <tbody>
        <tr><td>Survey 12</td><td class="sf-table__num">21:02:10</td></tr>
        <tr aria-current="true"><td>Survey 13</td><td class="sf-table__num">22:15:58</td></tr>
        <tr><td>Survey 14</td><td class="sf-table__num">22:16:46</td></tr>
        <tr class="sf-table__row--alert"><td>Survey 15</td><td class="sf-table__num">No data</td></tr>
      </tbody>
    </table>
  </div>
</sf-frame>`,
  },
  {
    slug: 'chart',
    title: 'Chart with steering',
    summary: 'Points on a grid, a direction pad to move one of them, and the readings.',
    html: `<sf-frame style="min-block-size:28rem">
  <h3 slot="title">Local chart</h3>
  ${nav([['Chart', 'sf-role-tertiary', true], ['Routes', 'sf-role-secondary'], null])}
  <div style="display:grid;grid-template-columns:minmax(0,1fr) auto;gap:2rem;align-items:center">
    <sf-plot id="showcase-plot" label="Local chart" columns="10" rows="5" style="--sf-plot-ratio:2 / 1">
      <sf-plot-point id="showcase-craft" x="50" y="50" tone="caution" marker="triangle">Craft</sf-plot-point>
      <sf-plot-point x="24" y="74">Relay 4</sf-plot-point>
      <sf-plot-point x="72" y="26" tone="secondary" marker="diamond">Survey buoy</sf-plot-point>
      <sf-plot-point x="64" y="84" tone="alert" marker="square">Hazard</sf-plot-point>
    </sf-plot>
    <div style="display:grid;gap:1rem;justify-items:center">
      <sf-dpad id="showcase-dpad" label="Steer the craft" center-label="Return to center" repeat></sf-dpad>
      <sf-readout id="showcase-position" value="50 50" label="Position" live></sf-readout>
    </div>
  </div>
</sf-frame>`,
  },
  {
    slug: 'flight-console',
    title: 'Flight console',
    summary: 'A fanned dial around a direction pad, beside numbered keys and a status strip.',
    html: `<sf-frame style="min-block-size:34rem">
  <h3 slot="title">Flight control</h3>
  ${nav([['Mode select', 'sf-role-accent', true], ['Shuttle ops', 'sf-role-tertiary'], ['Telemetry', 'sf-role-accent'], ['Course select', 'sf-role-secondary'], null])}
  <div style="display:grid;gap:1.5rem">
    <div style="display:flex;flex-wrap:wrap;gap:2rem;align-items:center">
      <sf-radial id="showcase-dial" label="Course" hub="0.3" style="--sf-radial-size:24rem">
        <sf-radial-ring>
          <sf-radial-key tone="accent">12</sf-radial-key>
          <sf-radial-key tone="secondary">41</sf-radial-key>
          <sf-radial-key tone="accent">27</sf-radial-key>
          <sf-radial-key tone="secondary">33</sf-radial-key>
          <sf-radial-key tone="accent">08</sf-radial-key>
          <sf-radial-key tone="secondary">54</sf-radial-key>
        </sf-radial-ring>
        <sf-radial-ring>
          <sf-radial-key>351</sf-radial-key>
          <sf-radial-key tone="primary">412</sf-radial-key>
          <sf-radial-key>132</sf-radial-key>
          <sf-radial-key tone="secondary">874</sf-radial-key>
          <sf-radial-key tone="accent" depth="2">Probe</sf-radial-key>
          <sf-radial-key tone="secondary" depth="3" span="1.5">Sweep</sf-radial-key>
          <sf-radial-key depth="2">Mode</sf-radial-key>
          <sf-radial-key tone="primary" depth="3" span="1.5">Launch</sf-radial-key>
        </sf-radial-ring>
        <sf-radial-ring start="15" sweep="140">
          <sf-radial-key tone="secondary" span="2">700</sf-radial-key>
          <sf-radial-key>200</sf-radial-key>
          <sf-radial-key tone="accent">640</sf-radial-key>
        </sf-radial-ring>
        <sf-dpad slot="center" label="Heading" repeat></sf-dpad>
      </sf-radial>
      <div style="display:grid;gap:1.5rem">
        <ol class="sf-keys">
          <li><span class="sf-keys__number">92</span><sf-button tone="accent">Course select</sf-button></li>
          <li><span class="sf-keys__number">14</span><sf-button tone="secondary">Calibrate</sf-button></li>
          <li><span class="sf-keys__number">23</span><sf-button tone="tertiary">Sensor control</sf-button></li>
          <li><span class="sf-keys__number">45</span><sf-button tone="primary">Engage</sf-button></li>
        </ol>
        <sf-readout id="showcase-course" value="None" label="Last key" live></sf-readout>
      </div>
    </div>
    ${strip}
  </div>
</sf-frame>`,
  },
  {
    slug: 'console-surface',
    title: 'Console surface',
    summary: 'A dial beside banks of keys held in hooks: two back to back, and one nested.',
    html: `<div class="sf-surface" style="align-items:start">
  <sf-radial class="sf-surface__fixed" label="Course" hub="0.4" style="--sf-radial-size:17rem">
    <sf-radial-ring>
      <sf-radial-key tone="accent">12</sf-radial-key>
      <sf-radial-key tone="secondary">41</sf-radial-key>
      <sf-radial-key tone="accent">27</sf-radial-key>
      <sf-radial-key tone="secondary">33</sf-radial-key>
      <sf-radial-key tone="accent">08</sf-radial-key>
      <sf-radial-key tone="secondary">54</sf-radial-key>
    </sf-radial-ring>
    <sf-radial-ring start="-100" sweep="200">
      <sf-radial-key>351</sf-radial-key>
      <sf-radial-key tone="primary">412</sf-radial-key>
      <sf-radial-key>132</sf-radial-key>
      <sf-radial-key tone="primary">874</sf-radial-key>
      <sf-radial-key>205</sf-radial-key>
    </sf-radial-ring>
    <sf-dpad slot="center" label="Course heading"></sf-dpad>
  </sf-radial>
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
      <sf-hook orientation="bottom-start" tone="tertiary" label="Trim" style="--sf-hook-arm:4rem">
        <div class="sf-key-grid" style="--sf-key-grid-columns:4">
          <span class="sf-key-grid__number">55</span>
          <sf-button tone="tertiary">Vent</sf-button>
          <sf-button tone="accent">Seal</sf-button>
          <span class="sf-key-grid__number">3</span>
          <span class="sf-key-grid__number">32</span>
          <sf-button tone="tertiary">Trim</sf-button>
          <sf-button tone="accent">Bias</sf-button>
          <span class="sf-key-grid__number">12</span>
        </div>
      </sf-hook>
    </div>
  </sf-hook>
</div>`,
  },
  {
    slug: 'diagnostics',
    title: 'Diagnostics',
    summary: 'A bar chart of meters with a status line.',
    html: `<sf-frame style="min-block-size:24rem">
  <h3 slot="title">Diagnostics</h3>
  ${nav([['Levels', 'sf-role-tertiary', true], ['History', 'sf-role-secondary'], null])}
  <div style="display:grid;gap:1.5rem">
    <sf-panel heading="Exposure by deck">
      <div class="sf-meter-group" style="inline-size:min(30rem,55vw)">
        <sf-meter label="Deck 4" value="92" tone="alert"></sf-meter>
        <sf-meter label="Deck 5" value="71" tone="alert"></sf-meter>
        <sf-meter label="Deck 6" value="48" tone="caution"></sf-meter>
        <sf-meter label="Deck 7" value="23"></sf-meter>
      </div>
    </sf-panel>
    <p class="sf-status sf-status--caution sf-status--end">Simulation ended</p>
  </div>
</sf-frame>`,
  },
  {
    slug: 'tabbed',
    title: 'Tabbed sections',
    summary: 'Tabs as the main navigation of a frame\u2019s content.',
    html: `<sf-frame style="min-block-size:24rem">
  <h3 slot="title">Engineering</h3>
  ${nav([['Overview', 'sf-role-tertiary', true], ['Crew', 'sf-role-secondary'], null])}
  <sf-tabs label="Systems" orientation="horizontal">
    <sf-tab>Power</sf-tab>
    <sf-tab>Sensors</sf-tab>
    <sf-tab>Logs</sf-tab>
    <sf-tab-panel>
      <div style="display:flex;flex-wrap:wrap;gap:2rem">
        <sf-panel heading="Output"><sf-readout value="1048" label="Field"></sf-readout></sf-panel>
        <sf-panel heading="Routing"><sf-toggle checked>Main bus</sf-toggle></sf-panel>
      </div>
    </sf-tab-panel>
    <sf-tab-panel><p class="sf-status">Twelve sensors active</p></sf-tab-panel>
    <sf-tab-panel><p class="sf-status">No new entries</p></sf-tab-panel>
  </sf-tabs>
</sf-frame>`,
  },
  {
    slug: 'red-alert',
    title: 'Red alert',
    summary: 'A whole frame recolored for an alert, with the banner above the controls.',
    html: `<div class="sf-root" data-sf-alert-frame="red" style="padding:0.5rem">
<sf-frame style="min-block-size:24rem">
  <h3 slot="title">Tactical</h3>
  ${nav([['Shields', 'sf-role-tertiary'], ['Weapons', 'sf-role-secondary'], null])}
  <div style="display:grid;gap:1.5rem">
    <sf-alert></sf-alert>
    <div style="display:flex;flex-wrap:wrap;gap:2rem">
      <sf-panel heading="Defense">
        <div style="display:grid;gap:var(--sf-segment-gap);inline-size:12rem">
          <sf-toggle checked>Shields</sf-toggle>
          <sf-toggle checked tone="secondary">Damage control</sf-toggle>
        </div>
      </sf-panel>
      <sf-panel heading="Status"><sf-readout value="82" label="Shields"></sf-readout></sf-panel>
    </div>
  </div>
</sf-frame>
</div>`,
  },
  {
    slug: 'menu',
    title: 'Numbered menu',
    summary: 'A numbered key column beside the list it selects from.',
    html: `<sf-frame style="min-block-size:22rem">
  <h3 slot="title">Mission files</h3>
  ${nav([['Files', 'sf-role-tertiary', true], null])}
  <div style="display:flex;flex-wrap:wrap;gap:3rem;align-items:flex-start">
    <ol class="sf-keys">
      <li><span class="sf-keys__number">51</span><sf-button tone="secondary">Orders</sf-button></li>
      <li><span class="sf-keys__number">47</span><sf-button tone="tertiary">Charts</sf-button></li>
      <li><span class="sf-keys__number">88</span><sf-button tone="secondary">Crew</sf-button></li>
      <li><span class="sf-keys__number">3</span><sf-button tone="primary">Logs</sf-button></li>
    </ol>
    <table class="sf-table">
      <caption>Orders</caption>
      <tbody>
        <tr><td>Survey the northern ridge</td><td>Open</td></tr>
        <tr aria-current="true"><td>Map the relay network</td><td>Current</td></tr>
        <tr class="sf-table__row--alert"><td>Report on the hazard</td><td>Overdue</td></tr>
      </tbody>
    </table>
  </div>
</sf-frame>`,
  },
  {
    slug: 'wall',
    title: 'Wall display',
    summary: 'Several panels side by side between two shared bars.',
    html: `<div class="sf-wall">
  <div class="sf-wall__bar" aria-hidden="true"><span></span><span class="sf-role-secondary" style="flex:3"></span><span class="sf-role-tertiary"></span></div>
  <div class="sf-wall__panels">
    <section class="sf-wall__panel">
      <h4 class="sf-wall__heading">Power</h4>
      <div class="sf-meter-group" style="--sf-meter-group-label-size:4rem">
        <sf-meter label="Main" value="88"></sf-meter>
        <sf-meter label="Reserve" value="64" tone="secondary"></sf-meter>
        <sf-meter label="Aux" value="12" tone="alert"></sf-meter>
      </div>
    </section>
    <section class="sf-wall__panel" style="--sf-wall-color:var(--sf-color-tertiary)">
      <h4 class="sf-wall__heading">Sections</h4>
      <table class="sf-table"><tbody>
        <tr><td>Forward</td><td>Nominal</td></tr>
        <tr aria-current="true"><td>Midship</td><td>Checking</td></tr>
        <tr class="sf-table__row--alert"><td>Aft</td><td>Fault</td></tr>
      </tbody></table>
    </section>
    <section class="sf-wall__panel" style="--sf-wall-color:var(--sf-color-accent)">
      <h4 class="sf-wall__heading">Readings</h4>
      <sf-readout value="47" label="Systems"></sf-readout>
      <sf-data-cascade columns="5" rows="3" seed="12"></sf-data-cascade>
    </section>
  </div>
  <div class="sf-wall__bar" aria-hidden="true"><span class="sf-role-tertiary"></span><span class="sf-role-secondary" style="flex:3"></span><span></span></div>
</div>`,
  },
];

import { html } from 'lit';
import { contours, plan, portrait, starfield, trace, wireframe } from './placeholders.js';

// Full pages that present content inside a frame: records, logs, charts and analysis.
// Every picture is a generated placeholder.
export default { title: 'Compositions/Displays', parameters: { layout: 'fullscreen' } };

const nav = (items) =>
  items.map((item, i) =>
    item
      ? html`<a slot="nav" class="sf-block ${item[1]}" href="#${i}" aria-current=${item[2] ? 'page' : 'false'}>${item[0]}</a>`
      : html`<span slot="nav" class="sf-block sf-frame__spacer sf-role-muted" aria-hidden="true"></span>`,
  );

/** The strip of blocks and large numerals that sits under a display. */
const footerStrip =
  () => html`<div style="display:flex;gap:var(--sf-segment-gap);align-items:end;margin-block-start:1.5rem">
  <span class="sf-block sf-role-tertiary" style="flex:1" aria-hidden="true"></span>
  <span class="sf-block sf-role-secondary" style="flex:1" aria-hidden="true"></span>
  <span class="sf-block sf-role-tertiary" style="flex:1" aria-hidden="true"></span>
  <sf-readout value="30040" label="Index"></sf-readout>
  <span class="sf-block sf-role-accent" style="flex:2" aria-hidden="true"></span>
</div>`;

/** A record: a field list, a portrait and the subject's name. */
export const RecordCard = {
  render: () => html`<sf-frame style="min-block-size:34rem;max-inline-size:1000px">
    <h1 slot="title">Crew records</h1>
    ${nav([['Search', 'sf-role-tertiary'], ['Record', 'sf-role-secondary', true], null, ['Export', 'sf-role-primary']])}
    <article style="display:grid;gap:1.5rem">
      <dl class="sf-fields">
        <dt>Rank</dt><dd>Lieutenant</dd>
        <dt>Assignment</dt><dd>Survey team, science division</dd>
        <dt>Service number</dt><dd>SV-204-881</dd>
      </dl>
      <div style="display:grid;grid-template-columns:minmax(0,1fr) 9rem;gap:2rem;align-items:start">
        <dl class="sf-fields">
          <dt>Born</dt><dd>12 March 2339</dd>
          <dt>Place of birth</dt><dd>Tycho City, Luna</dd>
          <dt>Joined</dt><dd>2361</dd>
          <dt>Field of study</dt><dd>Planetary geology</dd>
          <dt>Languages</dt><dd>Three</dd>
        </dl>
        <sf-viewport style="--sf-viewport-ratio:4 / 5">${portrait()}</sf-viewport>
      </div>
      <h2 class="sf-record-title">Okoro, Lt. Adaeze</h2>
    </article>
  </sf-frame>`,
};

/** A recorded picture with a reference grid, beside the list of entries it came from. */
export const SensorLog = {
  render: () => html`<sf-frame style="min-block-size:34rem;max-inline-size:1100px">
    <h1 slot="title">Sensor log</h1>
    ${nav([['Logs', 'sf-role-tertiary', true], ['Compare', 'sf-role-secondary'], null])}
    <div style="display:grid;grid-template-columns:minmax(0,1.6fr) minmax(0,1fr);gap:2rem;align-items:start">
      <sf-viewport grid columns="4" rows="4">
        ${starfield(21, 'Placeholder: recorded picture')}
        <span slot="caption">Survey team sensor log<br />Entry 13 · 22:15:58</span>
      </sf-viewport>
      <table class="sf-table">
        <caption>Entries</caption>
        <thead><tr><th>Entry</th><th class="sf-table__num">Time</th></tr></thead>
        <tbody>
          <tr><td>Survey 11</td><td class="sf-table__num">19:29:44</td></tr>
          <tr><td>Survey 12</td><td class="sf-table__num">21:02:10</td></tr>
          <tr aria-current="true"><td>Survey 13</td><td class="sf-table__num">22:15:58</td></tr>
          <tr><td>Survey 14</td><td class="sf-table__num">22:16:46</td></tr>
          <tr class="sf-table__row--alert"><td>Survey 15</td><td class="sf-table__num">No data</td></tr>
        </tbody>
      </table>
    </div>
  </sf-frame>`,
};

/** An analysis page: a drawing in brackets, a status line and the footer strip. */
export const Analysis = {
  render: () => html`<sf-frame style="min-block-size:36rem;max-inline-size:1000px">
    <h1 slot="title">Structural analysis</h1>
    ${nav([['03-141', 'sf-role-secondary'], ['04-107', 'sf-role-tertiary'], ['05-211', 'sf-role-primary', true], null])}
    <div style="display:grid;gap:1rem">
      <sf-viewport brackets tone="secondary" style="max-inline-size:34rem;--sf-viewport-ratio:16 / 9">
        ${wireframe('Placeholder: field drawing')}
        <span slot="caption">Scan enhancement · 2048 units</span>
      </sf-viewport>
      <p class="sf-status sf-status--alert sf-status--end" role="status">Integrity below limit</p>
      ${footerStrip()}
    </div>
  </sf-frame>`,
};

/** Four windows compared side by side. */
export const FourUp = {
  render: () => html`<sf-frame style="min-block-size:36rem;max-inline-size:1000px">
    <h1 slot="title">Sample comparison</h1>
    ${nav([['Samples', 'sf-role-tertiary', true], null])}
    <sf-quad label="Samples">
      <sf-viewport slot="first">${contours(3, 'Placeholder: sample one')}<span slot="caption">Sample 1</span></sf-viewport>
      <sf-viewport slot="second">${contours(8, 'Placeholder: sample two')}<span slot="caption">Sample 2</span></sf-viewport>
      <sf-viewport slot="third">${trace(5, 'Placeholder: sample three')}<span slot="caption">Sample 3</span></sf-viewport>
      <sf-viewport slot="fourth">${plan(11, 'Placeholder: sample four')}<span slot="caption">Sample 4</span></sf-viewport>
    </sf-quad>
  </sf-frame>`,
};

/** A chart on a grid with the readings beneath it. */
export const TacticalChart = {
  render: () => html`<sf-frame style="min-block-size:36rem;max-inline-size:1000px">
    <h1 slot="title">Local chart</h1>
    ${nav([['Chart', 'sf-role-tertiary', true], ['Routes', 'sf-role-secondary'], null])}
    <div style="display:grid;gap:1.5rem">
      <sf-plot label="Local chart" columns="10" rows="5" style="--sf-plot-ratio:2 / 1">
        <sf-plot-point x="18" y="74" tone="caution" marker="triangle">Home</sf-plot-point>
        <sf-plot-point x="44" y="48" marker="circle">Relay 4</sf-plot-point>
        <sf-plot-point x="68" y="26" tone="secondary" marker="diamond">Survey buoy</sf-plot-point>
        <sf-plot-point x="58" y="82" tone="alert" marker="square">Hazard</sf-plot-point>
      </sf-plot>
      <div style="display:flex;gap:2rem;flex-wrap:wrap">
        <sf-readout value="4" label="Contacts"></sf-readout>
        <sf-readout value="1" label="Hazards"></sf-readout>
        <sf-readout value="0217" label="Range"></sf-readout>
        <sf-data-cascade columns="6" rows="3" seed="47" style="margin-inline-start:auto"></sf-data-cascade>
      </div>
    </div>
  </sf-frame>`,
};

/** A bar chart of meters with a status line. */
export const Diagnostics = {
  render: () => html`<sf-frame style="min-block-size:32rem;max-inline-size:1000px">
    <h1 slot="title">Diagnostics</h1>
    ${nav([['Levels', 'sf-role-tertiary', true], ['History', 'sf-role-secondary'], null])}
    <div style="display:grid;gap:1.5rem">
      <sf-panel heading="Exposure by deck">
        <div class="sf-meter-group" style="inline-size:min(34rem,60vw)">
          <sf-meter label="Deck 4" value="92" tone="alert"></sf-meter>
          <sf-meter label="Deck 5" value="71" tone="alert"></sf-meter>
          <sf-meter label="Deck 6" value="48" tone="caution"></sf-meter>
          <sf-meter label="Deck 7" value="23"></sf-meter>
          <sf-meter label="Deck 8" value="9"></sf-meter>
        </div>
      </sf-panel>
      <p class="sf-status sf-status--caution sf-status--end" role="status">Simulation ended</p>
    </div>
  </sf-frame>`,
};

/** A splash page: an emblem between two bars and one line of text. */
export const Splash = {
  render: () => html`<div style="display:grid;gap:2rem;padding:2rem;max-inline-size:800px">
    <sf-bar cap="both" tone="tertiary"><h1 slot="title">Archive 40272</h1></sf-bar>
    <div style="display:grid;justify-items:center;gap:1.5rem">
      <div style="inline-size:14rem">${wireframe('Placeholder: emblem')}</div>
      <p class="sf-status">Access file · Survey log</p>
    </div>
    <sf-bar cap="both" tone="tertiary"></sf-bar>
  </div>`,
};

/** The two-region frame: a summary above, the work below, and the status strip beneath. */
export const TwoRegion = {
  render: () => html`<div style="max-inline-size:1000px;display:grid;gap:1.5rem">
    <sf-frame split style="min-block-size:34rem">
      <h1 slot="title">Archive 40274</h1>
      <span slot="upper-nav" class="sf-block sf-role-secondary">03-141</span>
      <span slot="upper-nav" class="sf-block sf-role-tertiary">04-107</span>
      <div slot="upper" style="display:flex;gap:2rem;align-items:flex-start;justify-content:space-between">
        <sf-data-cascade columns="8" rows="3" seed="40274"></sf-data-cascade>
        <dl class="sf-fields">
          <dt>Source</dt><dd>Survey team</dd>
          <dt>Entries</dt><dd>16</dd>
        </dl>
      </div>
      <a slot="nav" class="sf-block sf-role-primary" href="#scan" aria-current="page">Scan</a>
      <a slot="nav" class="sf-block sf-role-tertiary" href="#logs">Logs</a>
      <span slot="nav" class="sf-block sf-frame__spacer sf-role-muted" aria-hidden="true"></span>
      <div style="display:grid;gap:1rem">
        <sf-viewport style="max-inline-size:32rem;--sf-viewport-ratio:16 / 8">
          ${wireframe('Placeholder: field drawing')}
          <sf-callout slot="overlay" x="62" y="38" tone="alert">Section 342</sf-callout>
          <sf-callout slot="overlay" x="36" y="64" side="start" below>Core</sf-callout>
        </sf-viewport>
        <p class="sf-status sf-status--alert sf-status--end" role="status">Integrity below limit</p>
      </div>
    </sf-frame>
    <div class="sf-strip-stack">
      <div class="sf-strip">
        <span class="sf-strip__block sf-role-accent">RG 137</span>
        <span class="sf-strip__block sf-role-accent">HE 214</span>
        <span class="sf-strip__block sf-role-caution">AN 805</span>
        <span class="sf-strip__block sf-strip__block--narrow sf-role-caution" aria-hidden="true"></span>
        <span class="sf-strip__value">00</span>
        <span class="sf-strip__value">30040</span>
        <span class="sf-strip__block sf-role-accent">CA 115</span>
      </div>
      <div class="sf-strip">
        <span class="sf-strip__block sf-strip__block--wide sf-role-tertiary">RI 715</span>
        <span class="sf-strip__block sf-strip__block--narrow sf-role-tertiary" aria-hidden="true"></span>
        <span class="sf-strip__value">80</span>
        <span class="sf-strip__value">8692015</span>
        <span class="sf-strip__block sf-role-caution">RB 114</span>
        <span class="sf-strip__block sf-strip__block--cap sf-role-tertiary" aria-hidden="true"></span>
      </div>
    </div>
  </div>`,
};

/** A numbered key column beside the list it selects from. */
export const Menu = {
  render: () => html`<sf-frame style="min-block-size:30rem;max-inline-size:1000px">
    <h1 slot="title">Mission files</h1>
    ${nav([['Files', 'sf-role-tertiary', true], null])}
    <div style="display:grid;grid-template-columns:auto minmax(0,1fr);gap:3rem;align-items:start">
      <ol class="sf-keys">
        <li><span class="sf-keys__number">51</span><sf-button tone="secondary">Orders</sf-button></li>
        <li><span class="sf-keys__number">47</span><sf-button tone="tertiary">Charts</sf-button></li>
        <li><span class="sf-keys__number">88</span><sf-button tone="secondary">Crew</sf-button></li>
        <li><span class="sf-keys__number">3</span><sf-button tone="primary">Logs</sf-button></li>
        <li><span class="sf-keys__number">20</span><sf-button tone="tertiary">Stores</sf-button></li>
      </ol>
      <table class="sf-table">
        <caption>Orders</caption>
        <tbody>
          <tr><td>Survey the northern ridge</td><td>Open</td></tr>
          <tr aria-current="true"><td>Map the relay network</td><td>Current</td></tr>
          <tr><td>Recover buoy 4</td><td>Filed</td></tr>
          <tr class="sf-table__row--alert"><td>Report on the hazard</td><td>Overdue</td></tr>
        </tbody>
      </table>
    </div>
  </sf-frame>`,
};

/** A wall display: several panels side by side between two shared bars. */
export const Wall = {
  render: () => html`<div class="sf-wall" style="padding:1.5rem;max-inline-size:1060px">
    <div class="sf-wall__bar" aria-hidden="true"><span></span><span class="sf-role-secondary" style="flex:3"></span><span class="sf-role-tertiary"></span></div>
    <div class="sf-wall__panels">
      <section class="sf-wall__panel">
        <h2 class="sf-wall__heading">Power</h2>
        <div class="sf-meter-group" style="--sf-meter-group-label-size:4rem">
          <sf-meter label="Main" value="88"></sf-meter>
          <sf-meter label="Reserve" value="64" tone="secondary"></sf-meter>
          <sf-meter label="Aux" value="12" tone="alert"></sf-meter>
        </div>
      </section>
      <section class="sf-wall__panel" style="--sf-wall-color:var(--sf-color-tertiary)">
        <h2 class="sf-wall__heading">Sections</h2>
        <table class="sf-table">
          <tbody>
            <tr><td>Forward</td><td>Nominal</td></tr>
            <tr aria-current="true"><td>Midship</td><td>Checking</td></tr>
            <tr class="sf-table__row--alert"><td>Aft</td><td>Fault</td></tr>
            <tr><td>Lower</td><td>Nominal</td></tr>
          </tbody>
        </table>
      </section>
      <section class="sf-wall__panel" style="--sf-wall-color:var(--sf-color-accent)">
        <h2 class="sf-wall__heading">Readings</h2>
        <div style="display:flex;gap:1.5rem">
          <sf-readout value="47" label="Systems"></sf-readout>
          <sf-readout value="12" label="Sensors"></sf-readout>
        </div>
        <sf-data-cascade columns="5" rows="3" seed="12"></sf-data-cascade>
      </section>
    </div>
    <div class="sf-wall__bar" aria-hidden="true"><span class="sf-role-tertiary"></span><span class="sf-role-secondary" style="flex:3"></span><span></span></div>
  </div>`,
};

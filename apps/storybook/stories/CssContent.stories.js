import { html } from 'lit';
import { contours, plan, starfield, trace } from './placeholders.js';

export default { title: 'CSS/Content' };

export const Table = {
  render: () => html`<table class="sf-table">
    <caption>Log entries</caption>
    <thead>
      <tr><th>Entry</th><th>Author</th><th class="sf-table__num">Date</th><th>Status</th></tr>
    </thead>
    <tbody>
      <tr><td>Survey 12</td><td>A. Okoro</td><td class="sf-table__num">4571.2</td><td>Filed</td></tr>
      <tr aria-current="true"><td>Survey 13</td><td>M. Lindqvist</td><td class="sf-table__num">4571.9</td><td>Open</td></tr>
      <tr><td>Survey 14</td><td>R. Castellanos</td><td class="sf-table__num">4572.4</td><td>Filed</td></tr>
      <tr class="sf-table__row--alert"><td>Survey 15</td><td>T. Nakamura</td><td class="sf-table__num">4573.0</td><td>Data lost</td></tr>
      <tr><td>Survey 16</td><td>A. Okoro</td><td class="sf-table__num">4573.6</td><td>Filed</td></tr>
    </tbody>
  </table>`,
};

export const Fields = {
  render: () => html`<dl class="sf-fields" style="max-inline-size:32rem">
    <dt>Rank</dt><dd>Lieutenant</dd>
    <dt>Assignment</dt><dd>Survey team, science division</dd>
    <dt>Service number</dt><dd>SV-204-881</dd>
    <dt>Joined</dt><dd>2361</dd>
  </dl>`,
};

export const Status = {
  render: () => html`<div style="display:grid;gap:1rem">
    <p class="sf-status">Search in progress</p>
    <p class="sf-status sf-status--primary">Scan complete</p>
    <p class="sf-status sf-status--caution">Simulation ended</p>
    <p class="sf-status sf-status--alert" role="alert">Environmental systems emergency</p>
  </div>`,
};

export const Quad = {
  render: () => html`<div class="sf-quad" style="max-inline-size:48rem">
    <div class="sf-quad__grid">
      <figure class="sf-viewport"><div class="sf-viewport__window">${contours(3)}</div></figure>
      <figure class="sf-viewport"><div class="sf-viewport__window">${starfield(9)}</div></figure>
      <figure class="sf-viewport"><div class="sf-viewport__window">${trace(5)}</div></figure>
      <figure class="sf-viewport"><div class="sf-viewport__window">${plan(11)}</div></figure>
    </div>
  </div>`,
};

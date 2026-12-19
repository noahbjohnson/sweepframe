import { html } from 'lit';
import { contours, plan, starfield, trace } from './placeholders.js';

export default { title: 'Elements/sf-quad', component: 'sf-quad' };

const block = (slot, role, text) =>
  html`<span slot=${slot} class="sf-block ${role}">${text}</span>`;

const arms = (name, n) => html`
  ${block(`${name}-arm`, 'sf-role-muted', `0${n}-8485`)}
  ${block(`${name}-arm`, 'sf-role-primary', `0${n}-6886`)}
  ${block(`${name}-arm`, 'sf-role-tertiary', `0${n}-2422`)}
`;

export const Default = {
  render: () => html`<sf-quad label="Sample comparison" style="max-inline-size:60rem">
    <sf-viewport slot="first">${contours(3, 'Placeholder: sample one')}</sf-viewport>
    <sf-viewport slot="second">${starfield(9, 'Placeholder: sample two')}</sf-viewport>
    <sf-viewport slot="third">${trace(5, 'Placeholder: sample three')}</sf-viewport>
    <sf-viewport slot="fourth">${plan(11, 'Placeholder: sample four')}</sf-viewport>
  </sf-quad>`,
};

/** Each arm filled with labeled blocks, and the lower pair in a second color. */
export const WithBlocks = {
  render:
    () => html`<sf-quad label="Sample comparison" tone="accent" lower-tone="primary" style="max-inline-size:60rem">
    <sf-viewport slot="first">${contours(3, 'Placeholder: sample one')}</sf-viewport>
    ${arms('first', 1)}
    <sf-viewport slot="second">${contours(8, 'Placeholder: sample two')}</sf-viewport>
    ${arms('second', 2)}
    <sf-viewport slot="third">${trace(5, 'Placeholder: sample three')}</sf-viewport>
    ${arms('third', 3)}
    <sf-viewport slot="fourth">${plan(11, 'Placeholder: sample four')}</sf-viewport>
    ${arms('fourth', 4)}
  </sf-quad>`,
};

export const Narrow = {
  render: () => html`<sf-quad label="Readings" style="max-inline-size:28rem">
    <sf-readout slot="first" value="47" label="Systems"></sf-readout>
    <sf-readout slot="second" value="12" label="Sensors"></sf-readout>
    <sf-readout slot="third" value="1048" label="Field"></sf-readout>
    <sf-readout slot="fourth" value="4" label="Contacts"></sf-readout>
  </sf-quad>`,
};

/** The minimal form: a plain cross, for the most display area. */
export const Plain = {
  render: () => html`<sf-quad plain label="Sample comparison" style="max-inline-size:60rem">
    <sf-viewport slot="first">${contours(3, 'Placeholder: sample one')}</sf-viewport>
    <sf-viewport slot="second">${starfield(9, 'Placeholder: sample two')}</sf-viewport>
    <sf-viewport slot="third">${trace(5, 'Placeholder: sample three')}</sf-viewport>
    <sf-viewport slot="fourth">${plan(11, 'Placeholder: sample four')}</sf-viewport>
  </sf-quad>`,
};

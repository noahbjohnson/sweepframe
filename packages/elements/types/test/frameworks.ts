// Type-checks the generated Vue and Svelte declarations against the real framework types.
// Nothing here runs; `tsc` fails the build if a declaration is wrong.

import type { JSX as Solid } from '@solidjs/web';
import type { JSX as Preact } from 'preact';
import type { SvelteHTMLElements } from 'svelte/elements';
import type { GlobalComponents } from 'vue';

type VueProps<Tag extends keyof GlobalComponents> = InstanceType<GlobalComponents[Tag]>['$props'];

const vueButton: VueProps<'sf-button'> = { tone: 'primary', disabled: true };
const vueReadout: VueProps<'sf-readout'> = { value: '47', countUp: true, digits: 4 };
const vueTabs: VueProps<'sf-tabs'> = { onSfChange: (event) => event.detail };
// @ts-expect-error tone only takes the role names
const vueWrong: VueProps<'sf-button'> = { tone: 'purple' };

const svelteButton: SvelteHTMLElements['sf-button'] = { tone: 'primary', class: 'wide' };
const svelteReadout: SvelteHTMLElements['sf-readout'] = { value: '47', 'count-up': true };
const svelteTabs: SvelteHTMLElements['sf-tabs'] = { 'onsf-change': (event) => event.detail };
// @ts-expect-error level only takes red, yellow or blue
const svelteWrong: SvelteHTMLElements['sf-alert'] = { level: 'green' };

const solidButton: Solid.IntrinsicElements['sf-button'] = { tone: 'primary', class: 'wide' };
const solidReadout: Solid.IntrinsicElements['sf-readout'] = { value: '47', 'count-up': true };
const solidTabs: Solid.IntrinsicElements['sf-tabs'] = { 'onSf-change': (event) => event.detail };
// @ts-expect-error orientation is vertical or horizontal
const solidWrong: Solid.IntrinsicElements['sf-tabs'] = { orientation: 'diagonal' };

const preactReadout: Preact.IntrinsicElements['sf-readout'] = { value: '47', countUp: true };
const preactTabs: Preact.IntrinsicElements['sf-tabs'] = { 'onsf-change': (event) => event.detail };
// @ts-expect-error cap is start, end, both or none
const preactWrong: Preact.IntrinsicElements['sf-bar'] = { cap: 'round' };

export {
  preactReadout,
  preactTabs,
  preactWrong,
  solidButton,
  solidReadout,
  solidTabs,
  solidWrong,
  svelteButton,
  svelteReadout,
  svelteTabs,
  svelteWrong,
  vueButton,
  vueReadout,
  vueTabs,
  vueWrong,
};

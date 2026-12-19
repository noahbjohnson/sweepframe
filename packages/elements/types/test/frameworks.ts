// Type-checks the generated Vue and Svelte declarations against the real framework types.
// Nothing here runs; `tsc` fails the build if a declaration is wrong.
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

export {
  svelteButton,
  svelteReadout,
  svelteTabs,
  svelteWrong,
  vueButton,
  vueReadout,
  vueTabs,
  vueWrong,
};

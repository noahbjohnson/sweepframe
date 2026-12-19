import { html } from 'lit';

const tones = ['primary', 'secondary', 'tertiary', 'accent', 'neutral', 'alert', 'caution'];

export default {
  title: 'Elements/sf-button',
  component: 'sf-button',
  argTypes: {
    tone: { control: 'select', options: tones },
    cap: { control: 'select', options: ['both', 'start', 'end', 'none'] },
    disabled: { control: 'boolean' },
    label: { control: 'text' },
  },
  args: { tone: 'primary', cap: 'both', disabled: false, label: 'Engage' },
};

export const Playground = {
  render: ({ tone, cap, disabled, label }) =>
    html`<sf-button tone=${tone} cap=${cap} ?disabled=${disabled}>${label}</sf-button>`,
};

export const Tones = {
  render: () => html`<div style="display:flex;flex-wrap:wrap;gap:var(--sf-segment-gap)">
    ${tones.map((tone) => html`<sf-button tone=${tone}>${tone}</sf-button>`)}
    <sf-button disabled>Disabled</sf-button>
  </div>`,
};

export const Caps = {
  render: () => html`<div style="display:flex;gap:var(--sf-segment-gap)">
    <sf-button cap="start" tone="secondary">Start</sf-button>
    <sf-button cap="none" tone="tertiary">Block</sf-button>
    <sf-button cap="end" tone="secondary">End</sf-button>
  </div>`,
};

export const InAForm = {
  render: () => html`<form
    style="display:flex;gap:var(--sf-segment-gap);align-items:center"
    @submit=${(e) => {
      e.preventDefault();
      e.target.querySelector('p').textContent = 'Submitted';
    }}
  >
    <sf-button type="submit" tone="primary">Submit</sf-button>
    <sf-button type="reset" tone="secondary">Reset</sf-button>
    <p style="color:var(--sf-color-neutral);margin:0" aria-live="polite"></p>
  </form>`,
};

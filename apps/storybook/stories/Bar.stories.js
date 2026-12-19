import { html } from 'lit';

export default {
  title: 'Elements/sf-bar',
  component: 'sf-bar',
  argTypes: {
    cap: { control: 'select', options: ['end', 'start', 'both', 'none'] },
    tone: { control: 'select', options: ['primary', 'secondary', 'tertiary', 'accent', 'neutral'] },
    title: { control: 'text' },
  },
  args: { cap: 'end', tone: 'primary', title: 'Sweepframe' },
};

export const Playground = {
  render: ({ cap, tone, title }) => html`<sf-bar cap=${cap} tone=${tone} style="inline-size:640px">
    <span class="sf-bar__segment sf-role-${tone}"></span>
    <span class="sf-bar__segment sf-bar__segment--fixed sf-role-secondary"></span>
    ${title ? html`<h2 slot="title">${title}</h2>` : ''}
  </sf-bar>`,
};

export const Plain = {
  render: () => html`<sf-bar style="inline-size:640px"></sf-bar>`,
};

export const Caps = {
  render: () => html`<div style="display:grid;gap:1rem;inline-size:640px">
    ${['end', 'start', 'both', 'none'].map((cap) => html`<sf-bar cap=${cap} tone="secondary"></sf-bar>`)}
  </div>`,
};

import { html } from 'lit';

export default {
  title: 'Elements/sf-elbow',
  component: 'sf-elbow',
  argTypes: {
    orientation: {
      control: 'select',
      options: ['top-start', 'top-end', 'bottom-start', 'bottom-end'],
    },
    tone: { control: 'select', options: ['primary', 'secondary', 'tertiary', 'accent', 'neutral'] },
  },
  args: { orientation: 'top-start', tone: 'primary' },
};

export const Playground = {
  render: ({ orientation, tone }) =>
    html`<sf-elbow orientation=${orientation} tone=${tone} style="inline-size:320px;block-size:160px"></sf-elbow>`,
};

export const Orientations = {
  render: () => html`<div style="display:grid;grid-template-columns:repeat(2,240px);gap:1.5rem">
    ${['top-start', 'top-end', 'bottom-start', 'bottom-end'].map(
      (o) => html`<sf-elbow orientation=${o} style="block-size:120px"></sf-elbow>`,
    )}
  </div>`,
};

export const RightToLeft = {
  render:
    () => html`<div dir="rtl" style="display:grid;grid-template-columns:repeat(2,240px);gap:1.5rem">
    <sf-elbow orientation="top-start" style="block-size:120px"></sf-elbow>
    <sf-elbow orientation="top-end" style="block-size:120px"></sf-elbow>
  </div>`,
};

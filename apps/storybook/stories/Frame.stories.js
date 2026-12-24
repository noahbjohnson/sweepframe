import { html } from 'lit';

export default {
  title: 'Elements/sf-frame',
  component: 'sf-frame',
  argTypes: {
    width: { control: { type: 'range', min: 320, max: 1400, step: 10 } },
    title: { control: 'text' },
    landmarks: { control: 'boolean' },
  },
  args: { width: 1000, title: 'Sweepframe', landmarks: false },
};

const nav = html`
  <a slot="nav" class="sf-block sf-role-tertiary" href="#systems">Systems</a>
  <a slot="nav" class="sf-block sf-role-secondary" href="#sensors">Sensors</a>
  <span slot="nav" class="sf-block sf-frame__spacer sf-role-muted" aria-hidden="true"></span>
  <a slot="nav" class="sf-block sf-role-primary" href="#logs">Logs</a>
`;

export const Default = {
  render: ({ width, title, landmarks }) => html`
    <sf-frame style="inline-size:${width}px;max-inline-size:100%;min-block-size:28rem" ?landmarks=${landmarks}>
      <h1 slot="title">${title}</h1>
      <span slot="header" class="sf-bar__segment sf-bar__segment--fixed sf-role-secondary"></span>
      ${nav}
      <p style="color:var(--sf-color-neutral);text-transform:uppercase">Content goes here.</p>
      <span slot="footer" class="sf-bar__segment sf-bar__segment--fixed sf-role-tertiary"></span>
    </sf-frame>
  `,
};

export const Collapsed = { ...Default, args: { width: 320 } };

export const CustomColor = {
  render: (args) =>
    html`<div style="--sf-frame-color: var(--sf-color-secondary)">${Default.render(args)}</div>`,
};

const intro = (collapsed, width) => html`
  <sf-frame
    collapsible
    ?collapsed=${collapsed}
    toggle-label="Intro"
    style="inline-size:${width}px;max-inline-size:100%;min-block-size:24rem"
  >
    <h1 slot="title">Sweepframe</h1>
    ${nav}
    <p style="margin:0;color:var(--sf-color-neutral);text-transform:uppercase">
      An introduction, with <a href="#more" style="color:inherit">a link</a>.
    </p>
  </sf-frame>
`;

/** A button on the side arm collapses the frame to its navigation. */
export const Collapsible = { render: ({ width }) => intro(false, width) };

/** Collapsed, the navigation stays in reach as a row between the two bars. */
export const CollapsedToNav = { render: ({ width }) => intro(true, width) };

/** The same below 36rem, where the navigation is a rail already. */
export const CollapsedToNavSmall = { ...CollapsedToNav, args: { width: 320 } };

/** An app shell: the frame keeps the height of its host and the content scrolls inside. */
export const Fill = {
  render: () => html`<sf-frame fill style="block-size:26rem;max-inline-size:900px">
    <h1 slot="title">Logs</h1>
    <a slot="nav" class="sf-block sf-role-tertiary" href="#today">Today</a>
    <a slot="nav" class="sf-block sf-role-secondary" href="#archive">Archive</a>
    <span slot="nav" class="sf-block sf-frame__spacer sf-role-muted" aria-hidden="true"></span>
    <div style="display:grid;gap:1rem;color:var(--sf-color-neutral);text-transform:uppercase">
      ${Array.from({ length: 24 }, (_, i) => html`<p style="margin:0">Log entry ${i + 1}</p>`)}
    </div>
  </sf-frame>`,
};

/** Two regions sharing one side arm: a short summary above and the main region below. */
export const Split = {
  render: () => html`<sf-frame split style="min-block-size:32rem;max-inline-size:900px">
    <h1 slot="title">Archive</h1>
    <p slot="upper" style="margin:0;color:var(--sf-color-neutral);text-transform:uppercase">Summary</p>
    <a slot="nav" class="sf-block sf-role-tertiary" href="#a">Scan</a>
    <a slot="nav" class="sf-block sf-role-secondary" href="#b">Logs</a>
    <span slot="nav" class="sf-block sf-frame__spacer sf-role-muted" aria-hidden="true"></span>
    <p style="margin:0;color:var(--sf-color-neutral);text-transform:uppercase">Main region</p>
  </sf-frame>`,
};

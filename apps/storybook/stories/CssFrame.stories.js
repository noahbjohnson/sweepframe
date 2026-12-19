import { html } from 'lit';

export default {
  title: 'CSS/Frame',
  argTypes: { width: { control: { type: 'range', min: 320, max: 1400, step: 10 } } },
  args: { width: 1000 },
};

const region = (title, rows) => html`
  <div class="sf-frame">
    <div class="sf-frame__layout">
      <div class="sf-frame__elbow sf-frame__elbow--top" aria-hidden="true"></div>
      <div class="sf-frame__header sf-bar">
        <span class="sf-bar__segment" aria-hidden="true"></span>
        ${title ? html`<h2 class="sf-bar__title">${title}</h2>` : ''}
        <span class="sf-bar__cap" aria-hidden="true"></span>
      </div>
      <nav class="sf-frame__sidebar" aria-label=${title || 'Sections'}>
        <a class="sf-block sf-role-tertiary" href="#a">Systems</a>
        <a class="sf-block sf-role-secondary" href="#b">Sensors</a>
      </nav>
      <div class="sf-frame__content" style="color:var(--sf-color-neutral);text-transform:uppercase">${rows}</div>
      <div class="sf-frame__elbow sf-frame__elbow--bottom sf-role-secondary" aria-hidden="true"></div>
      <div class="sf-frame__footer sf-bar" aria-hidden="true">
        <span class="sf-bar__segment sf-role-secondary"></span>
        <span class="sf-bar__cap sf-role-secondary"></span>
      </div>
    </div>
  </div>
`;

export const Single = {
  render: ({ width }) =>
    html`<div style="inline-size:${width}px;max-inline-size:100%;min-block-size:28rem;display:grid">
      ${region('Sweepframe', 'Single frame')}
    </div>`,
};

export const Split = {
  render: ({ width }) =>
    html`<div class="sf-split" style="inline-size:${width}px;max-inline-size:100%">
      ${region('Sweepframe', 'Upper region')} ${region('', 'Lower region')}
    </div>`,
};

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

/** A page header collapsed to its links, over the page: the classes alone, with your own button. */
export const CollapsedHeader = {
  render: ({ width }) =>
    html`<div class="sf-split" style="inline-size:${width}px;max-inline-size:100%">
      <div class="sf-frame sf-frame--collapsed">
        <div class="sf-frame__layout">
          <div class="sf-frame__elbow sf-frame__elbow--top" aria-hidden="true"></div>
          <div class="sf-frame__header sf-bar">
            <span class="sf-bar__segment" aria-hidden="true"></span>
            <h2 class="sf-bar__title">Sweepframe</h2>
            <span class="sf-bar__cap" aria-hidden="true"></span>
          </div>
          <div class="sf-frame__sidebar">
            <nav aria-label="Site">
              <a class="sf-block sf-role-tertiary" href="#a">Systems</a>
              <a class="sf-block sf-role-secondary" href="#b">Sensors</a>
            </nav>
            <button class="sf-block sf-frame__toggle" type="button" aria-expanded="false" aria-controls="intro">
              Intro
            </button>
          </div>
          <div class="sf-frame__content" id="intro">Introduction</div>
          <div class="sf-frame__elbow sf-frame__elbow--bottom" aria-hidden="true"></div>
          <div class="sf-frame__footer sf-bar" aria-hidden="true">
            <span class="sf-bar__segment"></span>
            <span class="sf-bar__cap"></span>
          </div>
        </div>
      </div>
      ${region('', 'The page')}
    </div>`,
};

import { html } from 'lit';

const themes = [
  ['relics', 'Relics', 'Orange and lilac, after printed production art. The default.'],
  ['haven', 'Haven', 'Amber, sage and steel blue, after pilot and Generations-era consoles.'],
  ['all-good-things', 'All Good Things', 'Straw, periwinkle and cream, after the series finale.'],
  ['emissary', 'Emissary', 'Butter yellow, sky blue and pink, after mid-1990s consoles.'],
  ['tapestry', 'Tapestry', 'Peach and lavender, after the Enterprise-E.'],
  ['qpid', 'Qpid', 'Tangerine and gold on navy, after the animated Cerritos.'],
  ['bynar', 'Bynar', 'High contrast: text on every fill reaches 7:1.'],
];

export default {
  title: 'Foundations/Themes',
  parameters: { layout: 'fullscreen' },
};

export const AllThemes = {
  render: () => html`<div style="display:grid;gap:var(--sf-segment-gap)">
    ${themes.map(
      ([id, name, description]) => html`<section
        data-sf-theme=${id}
        aria-labelledby="theme-${id}"
        style="display:grid;grid-template-columns:12rem 1fr;gap:1rem;align-items:center;padding:0.75rem"
      >
        <div>
          <h2 id="theme-${id}" style="margin:0;color:var(--sf-color-primary);text-transform:uppercase;font-weight:500">
            ${name}
          </h2>
          <p style="margin:0;color:var(--sf-color-neutral);font-size:0.8rem">${description}</p>
        </div>
        <div style="display:flex;flex-wrap:wrap;gap:var(--sf-segment-gap);align-items:center">
          <sf-button tone="primary">Primary</sf-button>
          <sf-button tone="secondary">Secondary</sf-button>
          <sf-button tone="tertiary">Tertiary</sf-button>
          <sf-button tone="accent">Accent</sf-button>
          <sf-button tone="neutral">Neutral</sf-button>
          <span class="sf-block sf-role-muted" style="inline-size:3rem;block-size:var(--sf-control-height)" aria-hidden="true"></span>
          <sf-toggle checked>Shields</sf-toggle>
          <sf-readout value="47" label="Systems"></sf-readout>
        </div>
      </section>`,
    )}
  </div>`,
};

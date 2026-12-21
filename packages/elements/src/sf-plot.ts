import { css, html, LitElement, nothing } from 'lit';
import { sweepframeStyles } from './styles.js';

const tones = ['primary', 'secondary', 'tertiary', 'accent', 'alert', 'caution'] as const;
const markers = ['circle', 'square', 'diamond', 'triangle', 'ring'] as const;

/**
 * A chart on a grid: a ruled field with labeled markers placed by coordinates, like a
 * star chart or a floor plan. Put `sf-plot-point` elements inside. Assistive technology
 * reads the plot as a list of its points, each with its label and coordinates.
 *
 * @slot - `sf-plot-point` elements.
 * @csspart plot - The ruled field.
 *
 * @cssprop --sf-plot-ratio - Aspect ratio of the field. Defaults to 4 / 3.
 *
 * @tagname sf-plot
 */
export class SfPlot extends LitElement {
  static override properties = {
    label: { type: String },
    columns: { type: Number },
    rows: { type: Number },
    xMin: { type: Number, attribute: 'x-min' },
    xMax: { type: Number, attribute: 'x-max' },
    yMin: { type: Number, attribute: 'y-min' },
    yMax: { type: Number, attribute: 'y-max' },
    sweep: { type: Boolean, reflect: true },
  };

  static override styles = [
    sweepframeStyles,
    css`
      :host {
        display: block;
      }

      :host([hidden]) {
        display: none;
      }
    `,
  ];

  /** The accessible name of the chart. */
  declare label: string;
  /** Grid columns ruled on the field. */
  declare columns: number;
  /** Grid rows ruled on the field. */
  declare rows: number;
  /** The x value at the start edge. */
  declare xMin: number;
  /** The x value at the end edge. */
  declare xMax: number;
  /** The y value at the bottom edge. */
  declare yMin: number;
  /** The y value at the top edge. */
  declare yMax: number;
  /** Draw a beam that turns about the center. It is decoration and is off under reduced motion. */
  declare sweep: boolean;

  constructor() {
    super();
    this.label = '';
    this.columns = 8;
    this.rows = 6;
    this.xMin = 0;
    this.xMax = 100;
    this.yMin = 0;
    this.yMax = 100;
    this.sweep = false;
  }

  override connectedCallback() {
    super.connectedCallback();
    this.setAttribute('role', 'list');
  }

  override updated() {
    // The points read the ranges from these, so they are set on the host they sit in.
    this.style.setProperty('--sf-plot-x-min', String(this.xMin));
    this.style.setProperty('--sf-plot-x-max', String(this.xMax));
    this.style.setProperty('--sf-plot-y-min', String(this.yMin));
    this.style.setProperty('--sf-plot-y-max', String(this.yMax));
    if (this.label) this.setAttribute('aria-label', this.label);
    else this.removeAttribute('aria-label');
  }

  override render() {
    const style = `--sf-plot-columns:${Math.max(1, this.columns)};--sf-plot-rows:${Math.max(1, this.rows)}`;
    return html`<div part="plot" class="sf-plot" style=${style}>
      ${this.sweep ? html`<div class="sf-plot__sweep" aria-hidden="true"></div>` : nothing}<slot></slot>
    </div>`;
  }
}

/**
 * One labeled marker on an `sf-plot`. Its shape and its label identify it, so it never
 * depends on color.
 *
 * @slot - The label.
 * @csspart marker - The marker.
 *
 * @tagname sf-plot-point
 */
export class SfPlotPoint extends LitElement {
  static override properties = {
    x: { type: Number },
    y: { type: Number },
    tone: { type: String, reflect: true },
    marker: { type: String, reflect: true },
  };

  static override styles = [
    sweepframeStyles,
    css`
      :host {
        position: absolute;
        inset-inline-start: calc(
          (var(--sf-plot-point-x) - var(--sf-plot-x-min, 0)) /
            (var(--sf-plot-x-max, 100) - var(--sf-plot-x-min, 0)) * 100%
        );
        inset-block-end: calc(
          (var(--sf-plot-point-y) - var(--sf-plot-y-min, 0)) /
            (var(--sf-plot-y-max, 100) - var(--sf-plot-y-min, 0)) * 100%
        );
        transform: translate(-0.45em, 50%);
      }

      :host([hidden]) {
        display: none;
      }

      .sf-plot__point {
        position: static;
        transform: none;
      }
    `,
  ];

  /** Horizontal position, in the plot's x range. */

  declare x: number;
  /** Vertical position, in the plot's y range. */
  declare y: number;
  /** The color of the marker and label. */
  declare tone: (typeof tones)[number];
  /** `circle` (default), `square`, `diamond`, `triangle` or `ring`. */
  declare marker: (typeof markers)[number];

  constructor() {
    super();
    this.x = 0;
    this.y = 0;
    this.tone = 'primary';
    this.marker = 'circle';
  }

  override connectedCallback() {
    super.connectedCallback();
    this.setAttribute('role', 'listitem');
  }

  override updated() {
    this.style.setProperty('--sf-plot-point-x', String(this.x));
    this.style.setProperty('--sf-plot-point-y', String(this.y));
  }

  override render() {
    const tone = tones.includes(this.tone) ? this.tone : 'primary';
    const marker = markers.includes(this.marker) ? this.marker : 'circle';
    return html`<span class="sf-plot__point sf-plot__point--${tone}">
      <span part="marker" class="sf-plot__marker sf-plot__marker--${marker}" aria-hidden="true"></span>
      <span><slot></slot></span>
      <span class="sf-visually-hidden">, at ${this.x}, ${this.y}</span>
    </span>`;
  }
}

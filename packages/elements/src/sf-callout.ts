import { css, html, LitElement } from 'lit';
import { sweepframeStyles } from './styles.js';

const tones = ['caution', 'alert', 'primary', 'secondary', 'neutral'] as const;

/**
 * A callout: a label joined to a point on a picture by a thin right-angled leader line.
 * Put it in the `overlay` slot of an `sf-viewport` (or in any positioned element) and
 * give the point as `x` and `y`, each from 0 to 100, measured from the top start corner.
 * The label is ordinary text, so it is read with the figure.
 *
 * @slot - The label.
 * @csspart callout - The callout.
 *
 * @cssprop --sf-callout-run - Length of the leader's horizontal part. Defaults to 3rem.
 * @cssprop --sf-callout-rise - Length of the leader's vertical part. Defaults to 1.5rem.
 *
 * @tagname sf-callout
 */
export class SfCallout extends LitElement {
  static override properties = {
    x: { type: Number },
    y: { type: Number },
    side: { type: String, reflect: true },
    below: { type: Boolean, reflect: true },
    tone: { type: String, reflect: true },
  };

  static override styles = [
    sweepframeStyles,
    css`
      /* The callout places itself in the overlay, so the host adds no box of its own. */
      :host {
        display: contents;
      }

      :host([hidden]) {
        display: none;
      }
    `,
  ];

  /** Horizontal position of the point, 0 to 100. */
  declare x: number;
  /** Vertical position of the point, 0 to 100 from the top. */
  declare y: number;
  /** Which way the leader runs to the label: `end` (default) or `start`. */
  declare side: 'end' | 'start';
  /** Send the leader and label below the point instead of above it. */
  declare below: boolean;
  /** The color of the leader and label. */
  declare tone: (typeof tones)[number];

  constructor() {
    super();
    this.x = 50;
    this.y = 50;
    this.side = 'end';
    this.below = false;
    this.tone = 'caution';
  }

  override render() {
    const tone = tones.includes(this.tone) ? this.tone : 'caution';
    const classes = [
      'sf-callout',
      tone === 'caution' ? '' : `sf-callout--${tone}`,
      this.side === 'start' ? 'sf-callout--start' : '',
      this.below ? 'sf-callout--below' : '',
    ]
      .filter(Boolean)
      .join(' ');
    return html`<span
      part="callout"
      class=${classes}
      style="--sf-callout-x:${this.x / 100};--sf-callout-y:${this.y / 100}"
    >
      <span class="sf-callout__leader" aria-hidden="true"></span>
      <span class="sf-callout__label"><slot></slot></span>
    </span>`;
  }
}

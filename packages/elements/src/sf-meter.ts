import { css, html, LitElement } from 'lit';
import { sweepframeStyles } from './styles.js';

const tones = ['primary', 'secondary', 'tertiary', 'accent', 'alert', 'caution'] as const;

/**
 * A meter: a label, a horizontal bar on a ruled track, and the value in numerals. The
 * value is always shown as text, so the reading never rests on the bar's length or color.
 * Stack several inside an element with the `sf-meter-group` class for a bar chart whose
 * labels and scales line up.
 *
 * @csspart meter - The meter.
 * @csspart track - The ruled track.
 * @csspart fill - The bar.
 *
 * @cssprop --sf-meter-label-size - Width of the label column. Set by `.sf-meter-group`.
 *
 * @tagname sf-meter
 */
export class SfMeter extends LitElement {
  static override properties = {
    label: { type: String },
    value: { type: Number },
    min: { type: Number },
    max: { type: Number },
    valueText: { type: String, attribute: 'value-text' },
    ticks: { type: Number },
    tone: { type: String, reflect: true },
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

  /** What is measured. Shown beside the bar and used as the accessible name. */
  declare label: string;
  /** The current value. */
  declare value: number;
  /** The value at the start of the track. */
  declare min: number;
  /** The value at the end of the track. */
  declare max: number;
  /** The value as it should be shown and read, such as "72%". Defaults to the number. */
  declare valueText: string;
  /** Number of divisions ruled on the track. */
  declare ticks: number;
  /** The color of the bar and the value. */
  declare tone: (typeof tones)[number];

  constructor() {
    super();
    this.label = '';
    this.value = 0;
    this.min = 0;
    this.max = 100;
    this.valueText = '';
    this.ticks = 10;
    this.tone = 'primary';
  }

  override render() {
    const tone = tones.includes(this.tone) ? this.tone : 'primary';
    const span = this.max - this.min;
    const value = Math.min(this.max, Math.max(this.min, this.value));
    const fraction = span > 0 ? (value - this.min) / span : 0;
    const text = this.valueText || String(this.value);
    return html`<div
      part="meter"
      class="sf-meter sf-meter--${tone}"
      role="meter"
      aria-label=${this.label}
      aria-valuemin=${this.min}
      aria-valuemax=${this.max}
      aria-valuenow=${value}
      aria-valuetext=${text}
      style="--sf-meter-fraction:${fraction};--sf-meter-ticks:${Math.max(1, this.ticks)}"
    >
      <span class="sf-meter__label" aria-hidden="true">${this.label}</span>
      <span part="track" class="sf-meter__track"><span part="fill" class="sf-meter__fill"></span></span>
      <span class="sf-meter__value" aria-hidden="true">${text}</span>
    </div>`;
  }
}

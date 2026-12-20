import { css, html, LitElement, nothing } from 'lit';
import { sweepframeStyles } from './styles.js';

/**
 * A numeric readout in tabular figures with an optional label (T3, T6). With `count-up`,
 * numeric changes count up or down over the base motion duration, unless the user asks
 * for reduced motion. With `live`, the final value is announced politely; the animated
 * digits are hidden from assistive technology so they don't announce every frame.
 *
 * @csspart value - The numerals.
 * @csspart label - The label.
 *
 * @tagname sf-readout
 */
export class SfReadout extends LitElement {
  static override properties = {
    value: { type: String },
    label: { type: String },
    digits: { type: Number },
    countUp: { type: Boolean, attribute: 'count-up' },
    live: { type: Boolean },
    shown: { state: true },
  };

  static override styles = [
    sweepframeStyles,
    css`
      :host {
        display: inline-block;
      }

      :host([hidden]) {
        display: none;
      }
    `,
  ];

  /** The value to show. */

  declare value: string;
  /** A caption under the figures. */
  declare label: string;
  /** Minimum number of digits; shorter integers are zero padded. */
  declare digits: number;
  /** Count numeric changes up or down instead of jumping. */
  declare countUp: boolean;
  /** Announce new values to screen readers. */
  declare live: boolean;
  declare shown: string;

  private frame = 0;

  constructor() {
    super();
    this.value = '';
    this.label = '';
    this.digits = 0;
    this.countUp = false;
    this.live = false;
    this.shown = '';
  }

  private format(value: string) {
    if (this.digits > 0 && /^-?\d+$/.test(value)) {
      const negative = value.startsWith('-');
      return (negative ? '-' : '') + value.replace('-', '').padStart(this.digits, '0');
    }
    return value;
  }

  override willUpdate(changed: Map<string, unknown>) {
    if (!changed.has('value')) return;
    const previous = changed.get('value') as string | undefined;
    const from = Number(previous);
    const to = Number(this.value);
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    cancelAnimationFrame(this.frame);
    if (
      !this.animate ||
      reduce ||
      previous === undefined ||
      previous === '' ||
      !Number.isInteger(from) ||
      !Number.isInteger(to)
    ) {
      this.shown = this.value;
      return;
    }
    const duration =
      Number.parseFloat(getComputedStyle(this).getPropertyValue('--sf-motion-duration-base')) *
        1000 || 240;
    const start = performance.now();
    const step = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      this.shown = String(Math.round(from + (to - from) * t));
      if (t < 1) this.frame = requestAnimationFrame(step);
    };
    this.frame = requestAnimationFrame(step);
  }

  override disconnectedCallback() {
    super.disconnectedCallback();
    cancelAnimationFrame(this.frame);
  }

  override render() {
    return html`<span class="sf-readout">
      <span class="sf-readout__value" part="value" aria-hidden=${this.live ? 'true' : nothing}>${this.format(this.shown)}</span>
      ${this.label ? html`<span class="sf-readout__label" part="label">${this.label}</span>` : nothing}
      ${
        this.live
          ? html`<span class="sf-visually-hidden" role="status">${this.format(this.value)}${this.label ? ` ${this.label}` : ''}</span>`
          : nothing
      }
    </span>`;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'sf-readout': SfReadout;
  }
}

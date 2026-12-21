import { css, html, LitElement, nothing } from 'lit';
import { sweepframeStyles } from './styles.js';

const tones = ['primary', 'secondary', 'tertiary', 'accent', 'neutral'] as const;

/**
 * A sweep: one continuous S-shaped band joining two regions. A bar runs across the top of
 * the first region, turns down into a shared arm, and turns again into a bar under the
 * second region. With `flip`, the band is mirrored.
 *
 * @slot - The first region, under the top bar.
 * @slot second - The second region, over the bottom bar.
 * @csspart sweep - The whole layout.
 * @cssprop --sf-sweep-arm - Width of the shared arm. Defaults to three control heights.
 * @cssprop --sf-sweep-bar - Thickness of the two bars. Defaults to the bar thickness.
 *
 * @tagname sf-sweep
 */
export class SfSweep extends LitElement {
  static override properties = {
    tone: { type: String, reflect: true },
    flip: { type: Boolean, reflect: true },
    label: { type: String },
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

      .sf-sweep {
        block-size: 100%;
      }
    `,
  ];

  /** The color of the band. */
  declare tone: (typeof tones)[number];
  /** Mirror the band: the top bar runs over the end side. */
  declare flip: boolean;
  /** Names the two regions as one group. */
  declare label: string;

  constructor() {
    super();
    this.tone = 'primary';
    this.flip = false;
    this.label = '';
  }

  override render() {
    const tone = tones.includes(this.tone) ? this.tone : 'primary';
    return html`<div
      part="sweep"
      class="sf-sweep ${this.flip ? 'sf-sweep--flip' : ''}"
      role=${this.label ? 'group' : nothing}
      aria-label=${this.label || nothing}
      style="--sf-sweep-color:var(--sf-color-${tone})"
    >
      <div class="sf-elbow sf-sweep__upper ${this.flip ? '' : 'sf-elbow--top-end'}" aria-hidden="true"></div>
      <div
        class="sf-elbow sf-sweep__lower ${this.flip ? 'sf-elbow--bottom-end' : 'sf-elbow--bottom-start'}"
        aria-hidden="true"
      ></div>
      <div class="sf-sweep__first"><slot></slot></div>
      <div class="sf-sweep__second"><slot name="second"></slot></div>
    </div>`;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'sf-sweep': SfSweep;
  }
}

import { css, html, LitElement } from 'lit';
import { sweepframeStyles } from './styles.js';

const orientations = ['top-start', 'top-end', 'bottom-start', 'bottom-end'] as const;
const tones = ['primary', 'secondary', 'tertiary', 'accent', 'neutral'] as const;

/**
 * A standalone elbow: a wide arm and a thin arm meeting at a swept corner. It fills its
 * box, so set the host's size to set the arm lengths. Decorative: hidden from
 * assistive technology.
 *
 * @csspart elbow - The drawn elbow.
 * @cssprop --sf-elbow-arm - Width of the thick arm. Defaults to the sidebar width.
 * @cssprop --sf-elbow-bar - Thickness of the thin arm. Defaults to the bar thickness.
 *
 * @tagname sf-elbow
 */
export class SfElbow extends LitElement {
  static override properties = {
    orientation: { type: String, reflect: true },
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

      .sf-elbow {
        inline-size: 100%;
        block-size: 100%;
      }
    `,
  ];

  /** Which corner the sweep sits in, in logical terms. */
  declare orientation: (typeof orientations)[number];
  /** The role color of the elbow. */
  declare tone: (typeof tones)[number];

  constructor() {
    super();
    this.orientation = 'top-start';
    this.tone = 'primary';
  }

  override connectedCallback() {
    super.connectedCallback();
    this.setAttribute('aria-hidden', 'true');
  }

  override render() {
    const orientation = orientations.includes(this.orientation) ? this.orientation : 'top-start';
    const tone = tones.includes(this.tone) ? this.tone : 'primary';
    const modifier = orientation === 'top-start' ? '' : `sf-elbow--${orientation}`;
    return html`<div part="elbow" class="sf-elbow ${modifier}" style="background: var(--sf-color-${tone})"></div>`;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'sf-elbow': SfElbow;
  }
}

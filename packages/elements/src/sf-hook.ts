import { css, html, LitElement, nothing } from 'lit';
import { sweepframeStyles } from './styles.js';

const orientations = ['top-start', 'top-end', 'bottom-start', 'bottom-end'] as const;
const tones = ['primary', 'secondary', 'tertiary', 'accent', 'neutral'] as const;

/**
 * A hook: an elbow that wraps content in its inner corner. The thick arm runs down one
 * side and the thin bar across the top or bottom, and the other two sides are open. Hooks
 * of opposite hands sit back to back, and a hook can go inside another, which is how the
 * interlocking consoles are built. With a `label`, the hook is a named group and the
 * label is printed at the far end of the arm.
 *
 * @slot - The content held in the hook.
 * @csspart hook - The whole hook.
 * @csspart body - The content region.
 * @cssprop --sf-hook-arm - Width of the thick arm. Defaults to three control heights.
 * @cssprop --sf-hook-bar - Thickness of the thin bar. Defaults to the bar thickness.
 *
 * @tagname sf-hook
 */
export class SfHook extends LitElement {
  static override properties = {
    orientation: { type: String, reflect: true },
    tone: { type: String, reflect: true },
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

      .sf-hook {
        block-size: 100%;
      }
    `,
  ];

  /** Which corner the sweep sits in: `top-start`, `top-end`, `bottom-start` or `bottom-end`. */
  declare orientation: (typeof orientations)[number];
  /** The color of the elbow. */
  declare tone: (typeof tones)[number];
  /** Names the group and is printed on the arm. */
  declare label: string;

  constructor() {
    super();
    this.orientation = 'top-start';
    this.tone = 'primary';
    this.label = '';
  }

  override render() {
    const orientation = orientations.includes(this.orientation) ? this.orientation : 'top-start';
    const tone = tones.includes(this.tone) ? this.tone : 'primary';
    const elbow = orientation === 'top-start' ? '' : `sf-elbow--${orientation}`;
    return html`<div
      part="hook"
      class="sf-hook sf-hook--${orientation}"
      role=${this.label ? 'group' : nothing}
      aria-label=${this.label || nothing}
      style="--sf-hook-color:var(--sf-color-${tone})"
    >
      <div class="sf-elbow ${elbow}" aria-hidden="true"></div>
      ${this.label ? html`<span class="sf-hook__label" aria-hidden="true">${this.label}</span>` : nothing}
      <div part="body" class="sf-hook__body"><slot></slot></div>
    </div>`;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'sf-hook': SfHook;
  }
}

import { css, html, LitElement, nothing } from 'lit';
import { sweepframeStyles } from './styles.js';

const tones = ['primary', 'secondary', 'tertiary', 'accent', 'neutral'] as const;

/**
 * A bar: segments separated by gaps, an optional title at the capped end, and caps.
 * With no slotted segments it draws one segment that fills the bar.
 *
 * @slot - Segments, usually `span.sf-bar__segment` elements with role classes.
 * @slot title - A heading set at the capped end of the bar.
 *
 * @csspart bar - The bar container.
 * @csspart cap-start - The start cap.
 * @csspart cap-end - The end cap.
 *
 * @tagname sf-bar
 */
export class SfBar extends LitElement {
  static override properties = {
    cap: { type: String, reflect: true },
    tone: { type: String, reflect: true },
    hasSegments: { state: true },
    hasTitle: { state: true },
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

      ::slotted(*) {
        flex: 1 1 0;
        min-inline-size: 0;
      }

      .sf-bar__title ::slotted(*) {
        margin: 0;
        font: inherit;
        letter-spacing: inherit;
        color: inherit;
      }
    `,
  ];

  /** Which ends carry a cap: `end` (default), `start`, `both` or `none`. */
  declare cap: 'end' | 'start' | 'both' | 'none';
  /** Color of the caps and the default segment. */
  declare tone: (typeof tones)[number];
  declare hasSegments: boolean;
  declare hasTitle: boolean;

  constructor() {
    super();
    this.cap = 'end';
    this.tone = 'primary';
    this.hasSegments = false;
    this.hasTitle = false;
  }

  private onSlotChange(event: Event) {
    const slot = event.target as HTMLSlotElement;
    const filled = slot.assignedElements({ flatten: true }).length > 0;
    if (slot.name === 'title') this.hasTitle = filled;
    else this.hasSegments = filled;
  }

  override render() {
    const tone = tones.includes(this.tone) ? this.tone : 'primary';
    const fill = `background: var(--sf-color-${tone})`;
    const start = this.cap === 'start' || this.cap === 'both';
    const end = this.cap === 'end' || this.cap === 'both';
    return html`<div class="sf-bar" part="bar">
      ${start ? html`<span class="sf-bar__cap sf-bar__cap--start" part="cap-start" style=${fill}></span>` : nothing}
      ${this.hasSegments ? nothing : html`<span class="sf-bar__segment" style=${fill}></span>`}
      <slot @slotchange=${this.onSlotChange}></slot>
      <span class="sf-bar__title" style="color: var(--sf-color-${tone})" ?hidden=${!this.hasTitle}>
        <slot name="title" @slotchange=${this.onSlotChange}></slot>
      </span>
      ${end ? html`<span class="sf-bar__cap" part="cap-end" style=${fill}></span>` : nothing}
    </div>`;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'sf-bar': SfBar;
  }
}

import { css, html, LitElement, nothing } from 'lit';
import { sweepframeStyles } from './styles.js';

const tones = ['primary', 'secondary', 'tertiary', 'accent', 'neutral'] as const;
const letters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';

/**
 * A media window: a picture, video, drawing or any other content in a plain rectangle,
 * with a caption in caps beneath. `brackets` swaps the border for a bracket down each
 * side. `grid` lays a thin reference grid over the content, with letters down one edge and
 * numbers along the other; the grid is decorative and hidden from assistive technology.
 *
 * Give pictures their own text alternative (`alt` on an image, a label on a drawing).
 *
 * @slot - The content: an `img`, `video`, `svg`, `canvas` or anything else. It fills the window.
 * @slot caption - The caption beneath the window.
 * @slot overlay - Things laid over the content, such as `sf-callout` labels.
 * @csspart viewport - The figure.
 * @csspart window - The window that holds the content.
 * @csspart caption - The caption.
 *
 * @cssprop --sf-viewport-ratio - Aspect ratio of the window. Defaults to 16 / 9.
 *
 * @tagname sf-viewport
 */
export class SfViewport extends LitElement {
  static override properties = {
    label: { type: String },
    brackets: { type: Boolean, reflect: true },
    grid: { type: Boolean, reflect: true },
    scan: { type: Boolean, reflect: true },
    columns: { type: Number },
    rows: { type: Number },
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

      ::slotted(:is(img, video, svg, canvas)) {
        display: block;
        inline-size: 100%;
        block-size: 100%;
        object-fit: cover;
      }

      .layout {
        display: grid;
        grid-template-columns: auto minmax(0, 1fr);
        gap: var(--sf-space-1) var(--sf-space-2);
      }

      .sf-viewport__axis--columns {
        grid-column: 2;
      }

      .sf-viewport__axis--rows {
        flex-direction: column;
      }

      .sf-viewport__window {
        grid-column: 2;
      }
    `,
  ];

  /** An accessible name for the figure, when the caption does not name it. */
  declare label: string;
  /** A bracket down each side in place of the plain border. */
  declare brackets: boolean;
  /** A reference grid over the content, with letters and numbers along the edges. */
  declare grid: boolean;
  /** Draw a line that travels down the window. It is decoration and is off under reduced motion. */
  declare scan: boolean;
  /** Grid columns. */
  declare columns: number;
  /** Grid rows, up to 26. */
  declare rows: number;
  /** Color of the brackets. */
  declare tone: (typeof tones)[number];

  constructor() {
    super();
    this.label = '';
    this.brackets = false;
    this.grid = false;
    this.scan = false;
    this.columns = 4;
    this.rows = 4;
    this.tone = 'secondary';
  }

  override render() {
    const tone = tones.includes(this.tone) ? this.tone : 'secondary';
    const columns = Math.max(1, Math.round(this.columns) || 1);
    const rows = Math.min(26, Math.max(1, Math.round(this.rows) || 1));
    const style = `--sf-viewport-columns:${columns};--sf-viewport-rows:${rows};--sf-viewport-color:var(--sf-color-${tone})`;
    return html`<figure
      part="viewport"
      class=${this.brackets ? 'sf-viewport sf-viewport--brackets' : 'sf-viewport'}
      style=${style}
      aria-label=${this.label || nothing}
    >
      <div class="layout">
        ${
          this.grid
            ? html`<div class="sf-viewport__axis sf-viewport__axis--columns" aria-hidden="true">
                  ${Array.from({ length: columns }, (_, i) => html`<span>${i + 1}</span>`)}
                </div>
                <div class="sf-viewport__axis sf-viewport__axis--rows" aria-hidden="true">
                  ${Array.from({ length: rows }, (_, i) => html`<span>${letters[i]}</span>`)}
                </div>`
            : nothing
        }
        <div part="window" class="sf-viewport__window">
          <slot></slot>
          ${this.grid ? html`<div class="sf-viewport__grid" aria-hidden="true"></div>` : nothing}
          ${this.scan ? html`<div class="sf-viewport__scan" aria-hidden="true"></div>` : nothing}
          <div class="sf-callout-layer"><slot name="overlay"></slot></div>
        </div>
      </div>
      <figcaption part="caption" class="sf-viewport__caption"><slot name="caption"></slot></figcaption>
    </figure>`;
  }
}

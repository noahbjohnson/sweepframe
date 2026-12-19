import { css, html, LitElement } from 'lit';
import { sweepframeStyles } from './styles.js';

const tones = ['primary', 'secondary', 'tertiary', 'accent', 'neutral'] as const;
type Tone = (typeof tones)[number];

const quadrants = [
  { name: 'first', corner: 'top-start', elbow: 'bottom-end', upper: true },
  { name: 'second', corner: 'top-end', elbow: 'bottom-start', upper: true },
  { name: 'third', corner: 'bottom-start', elbow: 'top-end', upper: false },
  { name: 'fourth', corner: 'bottom-end', elbow: '', upper: false },
] as const;

/**
 * A four-up display: four windows, each in its own small frame of an arm, an elbow and a
 * thin bar, mirrored so the four elbows sweep toward the center. Use it to compare four
 * pictures, charts or readings. Below about 34rem the four stack in one column. With
 * `plain`, the frames are replaced by a simple cross, which gives the content more room.
 *
 * Each arm takes blocks, such as `<span class="sf-block sf-role-tertiary">04-107</span>`;
 * an arm with none shows a single plain block.
 *
 * @slot first - Content of the top start window.
 * @slot second - Content of the top end window.
 * @slot third - Content of the bottom start window.
 * @slot fourth - Content of the bottom end window.
 * @slot first-arm - Blocks for the first window's arm. Also `second-arm`, `third-arm`, `fourth-arm`.
 * @csspart quadrant - Each of the four frames.
 *
 * @tagname sf-quad
 */
export class SfQuad extends LitElement {
  static override properties = {
    label: { type: String },
    tone: { type: String, reflect: true },
    lowerTone: { type: String, attribute: 'lower-tone', reflect: true },
    plain: { type: Boolean, reflect: true },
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

      ::slotted([slot$='-arm']),
      .sf-quadrant__arm slot > * {
        flex: 1 1 auto;
      }

      @container sf-quad (inline-size < 34rem) {
        .sf-quad__grid--swept {
          grid-template-columns: minmax(0, 1fr);
          gap: calc(var(--sf-segment-gap) * 2.5);
        }
      }
    `,
  ];

  /** An accessible name for the group of four. */
  declare label: string;
  /** Color of the two upper frames. */
  declare tone: Tone;
  /** Color of the two lower frames. */
  declare lowerTone: Tone;
  /**
   * The minimal form: no arms or elbows, only a cross in the tone color between the four
   * windows, which leaves the most room for the content.
   */
  declare plain: boolean;

  constructor() {
    super();
    this.label = '';
    this.tone = 'secondary';
    this.lowerTone = 'accent';
    this.plain = false;
  }

  override render() {
    const upper = tones.includes(this.tone) ? this.tone : 'secondary';
    const lower = tones.includes(this.lowerTone) ? this.lowerTone : 'accent';
    if (this.plain) {
      return html`<div class="sf-quad" role="group" aria-label=${this.label || 'Four views'}>
        <div class="sf-quad__grid" style="--sf-quad-color:var(--sf-color-${upper})">
          ${quadrants.map((q) => html`<div part="quadrant"><slot name=${q.name}></slot></div>`)}
        </div>
      </div>`;
    }
    return html`<div class="sf-quad" role="group" aria-label=${this.label || 'Four views'}>
      <div class="sf-quad__grid sf-quad__grid--swept">
        ${quadrants.map((q) => {
          const tone = q.upper ? upper : lower;
          return html`<div
            part="quadrant"
            class="sf-quadrant sf-quadrant--${q.corner}"
            style="--sf-quadrant-color:var(--sf-color-${tone})"
          >
            <div class="sf-quadrant__content"><slot name=${q.name}></slot></div>
            <div class="sf-quadrant__arm">
              <slot name="${q.name}-arm">
                <span class="sf-block sf-role-${tone}" aria-hidden="true"></span>
              </slot>
            </div>
            <span
              class="sf-quadrant__elbow sf-elbow ${q.elbow ? `sf-elbow--${q.elbow}` : ''}"
              aria-hidden="true"
            ></span>
            <span class="sf-quadrant__cap" aria-hidden="true"></span>
          </div>`;
        })}
      </div>
    </div>`;
  }
}

import { css, html, LitElement, nothing } from 'lit';
import { sweepframeStyles } from './styles.js';

const tones = ['primary', 'secondary', 'tertiary', 'accent', 'neutral'] as const;
const directions = ['up', 'left', 'right', 'down'] as const;
type Direction = (typeof directions)[number] | 'center';

const arrows: Record<string, Direction> = {
  ArrowUp: 'up',
  ArrowDown: 'down',
  ArrowLeft: 'left',
  ArrowRight: 'right',
};

/**
 * A direction pad: four direction keys around an optional center key, for panning,
 * stepping or steering. Every key is a real button with its own name. While focus is on
 * the pad, the arrow keys also press the matching direction, so it can be driven without
 * moving focus from key to key. With `repeat`, a held key keeps firing.
 *
 * @fires sf-move - When a key is pressed. `detail.direction` is `up`, `down`, `left`, `right` or `center`.
 * @csspart pad - The disc.
 * @csspart key - Each key.
 *
 * @cssprop --sf-dpad-size - Diameter of the pad. Defaults to five control heights; never below 6.5rem.
 *
 * @tagname sf-dpad
 */
export class SfDpad extends LitElement {
  static override properties = {
    label: { type: String },
    centerLabel: { type: String, attribute: 'center-label' },
    upLabel: { type: String, attribute: 'up-label' },
    downLabel: { type: String, attribute: 'down-label' },
    leftLabel: { type: String, attribute: 'left-label' },
    rightLabel: { type: String, attribute: 'right-label' },
    tone: { type: String, reflect: true },
    disabled: { type: Boolean, reflect: true },
    repeat: { type: Boolean, reflect: true },
    pressed: { state: true },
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

  /** The accessible name of the pad, such as "Pan" or "Heading". */
  declare label: string;
  /** Name of the center key. The center key is only shown when this is set. */
  declare centerLabel: string;
  /** Accessible name of the up key. */
  declare upLabel: string;
  /** Accessible name of the down key. */
  declare downLabel: string;
  /** Accessible name of the left key. */
  declare leftLabel: string;
  /** Accessible name of the right key. */
  declare rightLabel: string;
  /** Color of the disc. The keys take a contrasting color. */
  declare tone: (typeof tones)[number];
  /** Disables every key. */
  declare disabled: boolean;
  /** Keep firing while a key is held down. */
  declare repeat: boolean;
  declare pressed: Direction | '';

  private timer: number | undefined;

  constructor() {
    super();
    this.label = 'Direction';
    this.centerLabel = '';
    this.upLabel = 'Up';
    this.downLabel = 'Down';
    this.leftLabel = 'Left';
    this.rightLabel = 'Right';
    this.tone = 'tertiary';
    this.disabled = false;
    this.repeat = false;
    this.pressed = '';
  }

  override disconnectedCallback() {
    super.disconnectedCallback();
    this.release();
  }

  private move(direction: Direction) {
    if (this.disabled) return;
    this.dispatchEvent(
      new CustomEvent('sf-move', { detail: { direction }, bubbles: true, composed: true }),
    );
  }

  private onKeydown(event: KeyboardEvent) {
    const direction = arrows[event.key];
    if (!direction || this.disabled) return;
    // Keep the page from scrolling, and let a held arrow repeat only when asked to.
    event.preventDefault();
    if (event.repeat && !this.repeat) return;
    this.pressed = direction;
    this.move(direction);
  }

  private onKeyup(event: KeyboardEvent) {
    if (arrows[event.key]) this.pressed = '';
  }

  private onPointerdown(direction: Direction) {
    if (!this.repeat || this.disabled) return;
    this.release();
    this.timer = window.setInterval(() => this.move(direction), 150);
  }

  private release() {
    if (this.timer !== undefined) window.clearInterval(this.timer);
    this.timer = undefined;
  }

  private key(direction: Direction, label: string) {
    return html`<button
      part="key"
      type="button"
      class="sf-dpad__key sf-dpad__key--${direction}${this.pressed === direction ? ' sf-dpad__key--pressed' : ''}"
      aria-label=${label}
      ?disabled=${this.disabled}
      @click=${() => this.move(direction)}
      @pointerdown=${() => this.onPointerdown(direction)}
    ></button>`;
  }

  override render() {
    const tone = tones.includes(this.tone) ? this.tone : 'tertiary';
    return html`<div
      part="pad"
      class="sf-dpad"
      role="group"
      aria-label=${this.label}
      style="--sf-dpad-color:var(--sf-color-${tone});--sf-dpad-key:var(--sf-color-${tone === 'accent' ? 'tertiary' : 'accent'});--sf-dpad-center:var(--sf-color-${tone === 'primary' ? 'secondary' : 'primary'})"
      @keydown=${this.onKeydown}
      @keyup=${this.onKeyup}
      @pointerup=${this.release}
      @pointerleave=${this.release}
      @pointercancel=${this.release}
    >
      ${this.key('up', this.upLabel)} ${this.key('left', this.leftLabel)}
      ${this.centerLabel ? this.key('center', this.centerLabel) : nothing}
      ${this.key('right', this.rightLabel)} ${this.key('down', this.downLabel)}
    </div>`;
  }
}

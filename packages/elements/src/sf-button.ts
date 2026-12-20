import { css, html, LitElement, nothing } from 'lit';
import { sweepframeStyles } from './styles.js';

const tones = [
  'primary',
  'secondary',
  'tertiary',
  'accent',
  'neutral',
  'alert',
  'caution',
] as const;
type Tone = (typeof tones)[number];

/**
 * A pill button that takes part in forms. It never drops below the 24px target size,
 * keeps the visible focus ring, and submits or resets its form like a native button.
 *
 * @slot - The label.
 * @csspart button - The inner native button.
 *
 * @tagname sf-button
 */
export class SfButton extends LitElement {
  static formAssociated = true;

  static override shadowRootOptions = { ...LitElement.shadowRootOptions, delegatesFocus: true };

  static override properties = {
    tone: { type: String, reflect: true },
    cap: { type: String, reflect: true },
    type: { type: String, reflect: true },
    disabled: { type: Boolean, reflect: true },
    focusIndex: { state: true },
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

      .sf-pill {
        inline-size: 100%;
      }

      .sf-pill:disabled {
        cursor: not-allowed;
        background: var(--sf-color-surface);
        color: var(--sf-color-neutral);
        box-shadow: inset 0 0 0 2px var(--sf-color-neutral);
      }
    `,
  ];

  /** The role color of the button. */

  declare tone: Tone;
  /** Which ends are round: `both` (default), `start`, `end` or `none` for a block. */
  declare cap: 'both' | 'start' | 'end' | 'none';
  /** `button` (default), `submit` or `reset`, as on a native button. */
  declare type: 'button' | 'submit' | 'reset';
  /** Disables the button. */
  declare disabled: boolean;
  /** Tab index for the inner button. Set by groups that manage a single tab stop. */
  declare focusIndex: number | undefined;

  private readonly internals: ElementInternals;

  constructor() {
    super();
    this.tone = 'tertiary';
    this.cap = 'both';
    this.type = 'button';
    this.disabled = false;
    this.internals = this.attachInternals();
  }

  /** The form this button belongs to, if any. */
  get form(): HTMLFormElement | null {
    return this.internals.form;
  }

  formDisabledCallback(disabled: boolean) {
    this.disabled = disabled;
  }

  private onClick() {
    if (this.disabled) return;
    const form = this.internals.form;
    if (!form) return;
    if (this.type === 'submit') form.requestSubmit();
    else if (this.type === 'reset') form.reset();
  }

  override render() {
    const tone = tones.includes(this.tone) ? this.tone : 'tertiary';
    const capClass = {
      both: '',
      start: 'sf-pill--cap-start',
      end: 'sf-pill--cap-end',
      none: 'sf-pill--block',
    }[this.cap];
    return html`<button
      part="button"
      type="button"
      class="sf-pill sf-role-${tone} ${capClass ?? ''}"
      ?disabled=${this.disabled}
      tabindex=${this.focusIndex ?? nothing}
      @click=${this.onClick}
    >
      <slot></slot>
    </button>`;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'sf-button': SfButton;
  }
}

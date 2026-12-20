import { css, html, LitElement } from 'lit';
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

/**
 * An on and off switch (I9) that takes part in forms. On is a filled pill, off is an
 * outlined one, and the state word stays visible, so state never rests on color alone.
 *
 * @slot - The label.
 * @csspart toggle - The inner switch button.
 * @csspart state - The visible state word.
 * @fires change - When the user flips the switch.
 *
 * @tagname sf-toggle
 */
export class SfToggle extends LitElement {
  static formAssociated = true;

  static override shadowRootOptions = { ...LitElement.shadowRootOptions, delegatesFocus: true };

  static override properties = {
    checked: { type: Boolean, reflect: true },
    disabled: { type: Boolean, reflect: true },
    name: { type: String, reflect: true },
    value: { type: String },
    tone: { type: String, reflect: true },
    onLabel: { type: String, attribute: 'on-label' },
    offLabel: { type: String, attribute: 'off-label' },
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
        gap: var(--sf-space-3);
        justify-content: space-between;
        inline-size: 100%;
      }

      .sf-pill[aria-checked='false'] {
        background: var(--sf-color-surface);
        color: var(--sf-color-neutral);
        box-shadow: inset 0 0 0 2px var(--sf-color-neutral);
      }

      .sf-pill:disabled {
        cursor: not-allowed;
        opacity: 0.6;
      }

      [part='state'] {
        min-inline-size: 2.5em;
        text-align: end;
      }
    `,
  ];

  /** Whether the switch is on. */

  declare checked: boolean;
  /** Disables the switch. */
  declare disabled: boolean;
  /** The name sent with a form. */
  declare name: string;
  /** The value sent with a form when on. Defaults to `on`. */
  declare value: string;
  /** The role color of the switch. */
  declare tone: (typeof tones)[number];
  /** The word shown when on. Defaults to "On". */
  declare onLabel: string;
  /** The word shown when off. Defaults to "Off". */
  declare offLabel: string;

  private readonly internals: ElementInternals;
  private defaultChecked = false;

  constructor() {
    super();
    this.checked = false;
    this.disabled = false;
    this.name = '';
    this.value = 'on';
    this.tone = 'primary';
    this.onLabel = 'On';
    this.offLabel = 'Off';
    this.internals = this.attachInternals();
  }

  override connectedCallback() {
    super.connectedCallback();
    this.defaultChecked = this.hasAttribute('checked');
  }

  get form(): HTMLFormElement | null {
    return this.internals.form;
  }

  override updated(changed: Map<string, unknown>) {
    if (changed.has('checked') || changed.has('value')) {
      this.internals.setFormValue(this.checked ? this.value : null);
    }
  }

  formResetCallback() {
    this.checked = this.defaultChecked;
  }

  formStateRestoreCallback(state: string | null) {
    this.checked = state !== null;
  }

  formDisabledCallback(disabled: boolean) {
    this.disabled = disabled;
  }

  private onClick() {
    if (this.disabled) return;
    this.checked = !this.checked;
    this.dispatchEvent(new Event('change', { bubbles: true, composed: true }));
  }

  override render() {
    const tone = tones.includes(this.tone) ? this.tone : 'primary';
    return html`<button
      part="toggle"
      type="button"
      role="switch"
      class="sf-pill sf-role-${tone}"
      aria-checked=${this.checked ? 'true' : 'false'}
      ?disabled=${this.disabled}
      @click=${this.onClick}
    >
      <span part="label"><slot></slot></span>
      <span part="state" aria-hidden="true">${this.checked ? this.onLabel : this.offLabel}</span>
    </button>`;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'sf-toggle': SfToggle;
  }
}

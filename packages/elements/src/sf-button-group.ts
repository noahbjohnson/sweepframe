import { css, html, LitElement } from 'lit';
import type { SfButton } from './sf-button.js';

/**
 * A column (or row) of sf-button elements with one tab stop. Arrow keys move between
 * buttons, Home and End jump to the ends, and disabled buttons are skipped (L6).
 *
 * @slot - sf-button elements.
 * @csspart group - The toolbar container.
 *
 * @tagname sf-button-group
 */
export class SfButtonGroup extends LitElement {
  static override properties = {
    orientation: { type: String, reflect: true },
    label: { type: String },
  };

  static override styles = css`
    :host {
      display: inline-block;
    }

    :host([hidden]) {
      display: none;
    }

    [part='group'] {
      display: flex;
      flex-direction: column;
      gap: var(--sf-segment-gap);
    }

    :host([orientation='horizontal']) [part='group'] {
      flex-flow: row wrap;
    }
  `;

  /** `vertical` (default, a column of controls) or `horizontal`. */
  declare orientation: 'vertical' | 'horizontal';
  /** Accessible name for the group. */
  declare label: string;

  private active = 0;
  private readonly observer = new MutationObserver(() => this.syncTabStops());

  constructor() {
    super();
    this.orientation = 'vertical';
    this.label = '';
    this.addEventListener('keydown', (event) => this.onKeyDown(event));
    this.addEventListener('focusin', (event) => this.onFocusIn(event));
  }

  override connectedCallback() {
    super.connectedCallback();
    this.observer.observe(this, { subtree: true, attributes: true, attributeFilter: ['disabled'] });
  }

  override disconnectedCallback() {
    super.disconnectedCallback();
    this.observer.disconnect();
  }

  private get buttons(): SfButton[] {
    return [...this.querySelectorAll<SfButton>(':scope > sf-button')].filter((b) => !b.disabled);
  }

  private syncTabStops() {
    const buttons = this.buttons;
    if (this.active >= buttons.length) this.active = 0;
    buttons.forEach((button, i) => {
      button.focusIndex = i === this.active ? 0 : -1;
    });
    // Disabled buttons drop out of the tab order entirely.
    for (const button of this.querySelectorAll<SfButton>(':scope > sf-button[disabled]')) {
      button.focusIndex = -1;
    }
  }

  private onFocusIn(event: FocusEvent) {
    const index = this.buttons.indexOf(event.target as SfButton);
    if (index >= 0 && index !== this.active) {
      this.active = index;
      this.syncTabStops();
    }
  }

  private onKeyDown(event: KeyboardEvent) {
    const buttons = this.buttons;
    if (buttons.length === 0) return;
    const vertical = this.orientation !== 'horizontal';
    const next = vertical ? 'ArrowDown' : 'ArrowRight';
    const prev = vertical ? 'ArrowUp' : 'ArrowLeft';
    let index: number;
    if (event.key === next) index = (this.active + 1) % buttons.length;
    else if (event.key === prev) index = (this.active - 1 + buttons.length) % buttons.length;
    else if (event.key === 'Home') index = 0;
    else if (event.key === 'End') index = buttons.length - 1;
    else return;
    event.preventDefault();
    this.active = index;
    this.syncTabStops();
    buttons[index].focus();
  }

  private onSlotChange() {
    this.syncTabStops();
  }

  override render() {
    return html`<div
      part="group"
      role="toolbar"
      aria-orientation=${this.orientation === 'horizontal' ? 'horizontal' : 'vertical'}
      aria-label=${this.label || 'Controls'}
    >
      <slot @slotchange=${this.onSlotChange}></slot>
    </div>`;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'sf-button-group': SfButtonGroup;
  }
}

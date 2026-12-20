import { css, html, LitElement } from 'lit';
import { sweepframeStyles } from './styles.js';

let uid = 0;
const nextId = (prefix: string) => `${prefix}-${++uid}`;

/**
 * One tab. Its host carries role="tab", so ARIA relationships with its panel stay in the
 * light DOM. Selection adds a notch at the inline start, so it shows without color.
 *
 * @slot - The tab label.
 * @csspart tab - The drawn segment.
 *
 * @tagname sf-tab
 */
export class SfTab extends LitElement {
  static override properties = { selected: { type: Boolean, reflect: true } };

  static override styles = [
    sweepframeStyles,
    css`
      :host {
        display: block;
        outline: none;
        cursor: pointer;
      }

      :host([hidden]) {
        display: none;
      }

      .sf-block {
        block-size: 100%;
        box-sizing: border-box;
        min-block-size: var(--sf-control-height);
        border-inline-start: 0 solid var(--sf-color-surface);
      }

      :host([selected]) .sf-block {
        background: var(--sf-color-primary);
        color: var(--sf-color-on-primary);
        border-inline-start-width: calc(var(--sf-segment-gap) * 2);
      }

      :host(:focus-visible) .sf-block {
        outline: 2px solid var(--sf-color-focus);
        outline-offset: 2px;
      }
    `,
  ];

  /** Index of the selected tab. On a tab: whether it is the selected one. */

  declare selected: boolean;

  constructor() {
    super();
    this.selected = false;
  }

  override connectedCallback() {
    super.connectedCallback();
    this.setAttribute('role', 'tab');
    this.slot = 'tab';
    if (!this.id) this.id = nextId('sf-tab');
  }

  override updated() {
    this.setAttribute('aria-selected', String(this.selected));
    this.tabIndex = this.selected ? 0 : -1;
  }

  override render() {
    return html`<div part="tab" class="sf-block"><slot></slot></div>`;
  }
}

/**
 * The content for one tab. Hidden unless its tab is selected.
 *
 * @slot - The panel content.
 *
 * @tagname sf-tab-panel
 */
export class SfTabPanel extends LitElement {
  static override styles = css`
    :host {
      display: block;
    }

    :host([hidden]) {
      display: none;
    }

    :host(:focus-visible) {
      outline: 2px solid var(--sf-color-focus);
      outline-offset: 3px;
    }
  `;

  override connectedCallback() {
    super.connectedCallback();
    this.setAttribute('role', 'tabpanel');
    this.tabIndex = 0;
    if (!this.id) this.id = nextId('sf-tab-panel');
  }

  override render() {
    return html`<slot></slot>`;
  }
}

/**
 * Tabs in the WAI-ARIA pattern: arrow keys move and select, Home and End jump, one tab
 * stop for the list. Vertical by default, laid out as a side arm of segments (L5).
 *
 * @slot tab - sf-tab elements. They place themselves here.
 * @slot - sf-tab-panel elements, in the same order as the tabs.
 * @csspart tablist - The list of tabs.
 * @csspart panels - The panel area.
 * @fires sf-change - When the selected tab changes. `detail.index` is the new index.
 *
 * @tagname sf-tabs
 */
export class SfTabs extends LitElement {
  static override properties = {
    selected: { type: Number, reflect: true },
    orientation: { type: String, reflect: true },
    label: { type: String },
  };

  static override styles = css`
    :host {
      display: grid;
      grid-template-columns: minmax(var(--sf-sidebar-width), max-content) minmax(0, 1fr);
      gap: calc(var(--sf-segment-gap) * 4);
    }

    :host([hidden]) {
      display: none;
    }

    :host([orientation='horizontal']) {
      grid-template-columns: minmax(0, 1fr);
    }

    [part='tablist'] {
      display: flex;
      flex-direction: column;
      gap: var(--sf-segment-gap);
    }

    :host([orientation='horizontal']) [part='tablist'] {
      flex-flow: row wrap;
    }

    :host([orientation='horizontal']) ::slotted(sf-tab) {
      flex: 1 1 6rem;
    }
  `;

  /** Index of the selected tab. On a tab: whether it is the selected one. */

  declare selected: number;
  /** `vertical` (default) or `horizontal`. */
  declare orientation: 'vertical' | 'horizontal';
  /** Accessible name of the tab list. */
  declare label: string;

  constructor() {
    super();
    this.selected = 0;
    this.orientation = 'vertical';
    this.label = '';
  }

  private get tabs() {
    return [...this.querySelectorAll<SfTab>(':scope > sf-tab')];
  }

  private get panels() {
    return [...this.querySelectorAll<SfTabPanel>(':scope > sf-tab-panel')];
  }

  private sync() {
    const tabs = this.tabs;
    const panels = this.panels;
    if (tabs.length === 0) return;
    const selected = Math.min(Math.max(this.selected, 0), tabs.length - 1);
    tabs.forEach((tab, i) => {
      tab.selected = i === selected;
      const panel = panels[i];
      if (panel) {
        tab.setAttribute('aria-controls', panel.id);
        panel.setAttribute('aria-labelledby', tab.id);
        panel.hidden = i !== selected;
      }
    });
  }

  private select(index: number, focus: boolean) {
    const tabs = this.tabs;
    if (index === this.selected) {
      if (focus) tabs[index]?.focus();
      return;
    }
    this.selected = index;
    this.sync();
    if (focus) tabs[index]?.focus();
    this.dispatchEvent(
      new CustomEvent('sf-change', { detail: { index }, bubbles: true, composed: true }),
    );
  }

  private onClick(event: Event) {
    const index = this.tabs.indexOf((event.target as Element).closest('sf-tab') as SfTab);
    if (index >= 0) this.select(index, true);
  }

  private onKeyDown(event: KeyboardEvent) {
    const count = this.tabs.length;
    if (count === 0) return;
    const vertical = this.orientation !== 'horizontal';
    const keys: Record<string, number> = {
      [vertical ? 'ArrowDown' : 'ArrowRight']: (this.selected + 1) % count,
      [vertical ? 'ArrowUp' : 'ArrowLeft']: (this.selected - 1 + count) % count,
      Home: 0,
      End: count - 1,
    };
    if (!(event.key in keys)) return;
    event.preventDefault();
    this.select(keys[event.key], true);
  }

  override updated() {
    this.sync();
  }

  override render() {
    return html`<div
        part="tablist"
        role="tablist"
        aria-orientation=${this.orientation === 'horizontal' ? 'horizontal' : 'vertical'}
        aria-label=${this.label || 'Sections'}
        @click=${this.onClick}
        @keydown=${this.onKeyDown}
      >
        <slot name="tab" @slotchange=${() => this.sync()}></slot>
      </div>
      <div part="panels"><slot @slotchange=${() => this.sync()}></slot></div>`;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'sf-tabs': SfTabs;
    'sf-tab': SfTab;
    'sf-tab-panel': SfTabPanel;
  }
}

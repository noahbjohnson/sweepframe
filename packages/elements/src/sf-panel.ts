import { css, html, LitElement, nothing } from 'lit';
import { sweepframeStyles } from './styles.js';

let uid = 0;

/**
 * A bracketed group of controls (G12, L9). The heading sits in the top rail. When
 * collapsible, the heading becomes a disclosure button that shows and hides the body.
 *
 * @slot - The panel content.
 * @csspart panel - The bracket.
 * @csspart heading - The heading in the top rail (a button when collapsible).
 * @csspart body - The content region.
 * @cssprop --sf-panel-color - Fill of the bracket. Defaults to secondary.
 *
 * @tagname sf-panel
 */
export class SfPanel extends LitElement {
  static override properties = {
    heading: { type: String },
    collapsible: { type: Boolean, reflect: true },
    collapsed: { type: Boolean, reflect: true },
    side: { type: String, reflect: true },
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

      .heading {
        margin: 0;
        font: inherit;
        font-size: calc(var(--sf-panel-rail) * 1.25);
        line-height: var(--sf-panel-rail);
        letter-spacing: var(--sf-font-tracking);
        text-transform: uppercase;
        color: var(--sf-own-panel-color);
        white-space: nowrap;
      }

      button.heading {
        display: inline-flex;
        align-items: center;
        gap: 0.4em;
        min-block-size: var(--sf-shape-target-min);
        margin-block: calc((var(--sf-panel-rail) - var(--sf-shape-target-min)) / 2);
        padding: 0 0.2em;
        border: 0;
        background: transparent;
        cursor: pointer;
      }

      button.heading:focus-visible {
        outline: 2px solid var(--sf-color-focus);
        outline-offset: 2px;
      }

      .marker {
        display: inline-block;
        inline-size: 0;
        block-size: 0;
        border-block: 0.3em solid transparent;
        border-inline-start: 0.45em solid currentcolor;
        transition: rotate var(--sf-motion-duration-fast);
      }

      :host(:not([collapsed])) .marker {
        rotate: 90deg;
      }

      @media (prefers-reduced-motion: reduce) {
        .marker {
          transition: none;
        }
      }
    `,
  ];

  /** The heading shown at the top of the bracket. */

  declare heading: string;
  /** Make the heading a button that shows and hides the body. */
  declare collapsible: boolean;
  /** Whether a collapsible panel is closed. */
  declare collapsed: boolean;
  /** Which side the thick part of the bracket sits on: `start` (default) or `end`. */
  declare side: 'start' | 'end';

  private readonly ids = { heading: `sf-panel-heading-${++uid}`, body: `sf-panel-body-${uid}` };

  constructor() {
    super();
    this.heading = '';
    this.collapsible = false;
    this.collapsed = false;
    this.side = 'start';
  }

  private toggle() {
    this.collapsed = !this.collapsed;
    this.dispatchEvent(new Event('toggle', { bubbles: true, composed: true }));
  }

  private renderHeading() {
    if (!this.heading) return nothing;
    if (this.collapsible) {
      return html`<button
        class="heading sf-bar__title"
        part="heading"
        id=${this.ids.heading}
        aria-expanded=${this.collapsed ? 'false' : 'true'}
        aria-controls=${this.ids.body}
        @click=${this.toggle}
      >
        <span class="marker" aria-hidden="true"></span>${this.heading}
      </button>`;
    }
    return html`<span class="heading sf-bar__title" part="heading" id=${this.ids.heading}>${this.heading}</span>`;
  }

  override render() {
    const collapsed = this.collapsible && this.collapsed;
    return html`<section
      class="sf-panel ${collapsed ? 'sf-panel--collapsed' : ''} ${this.side === 'end' ? 'sf-panel--end' : ''}"
      part="panel"
      aria-labelledby=${this.heading ? this.ids.heading : nothing}
    >
      <div class="sf-panel__side" aria-hidden="true"></div>
      <div class="sf-panel__rail sf-panel__rail--top sf-bar">
        <span class="sf-bar__segment" aria-hidden="true"></span>
        ${this.renderHeading()}
        <span class="sf-bar__cap" aria-hidden="true"></span>
      </div>
      <div class="sf-panel__body" part="body" id=${this.ids.body} ?hidden=${collapsed}><slot></slot></div>
      <div class="sf-panel__rail sf-panel__rail--bottom sf-bar" aria-hidden="true">
        <span class="sf-bar__segment"></span>
        <span class="sf-bar__cap"></span>
      </div>
    </section>`;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'sf-panel': SfPanel;
  }
}

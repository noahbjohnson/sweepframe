import { css, html, LitElement, nothing } from 'lit';
import { sweepframeStyles } from './styles.js';

/**
 * A frame: a side arm of navigation joined by elbows to a header bar and a footer bar,
 * bounding the content. Sizes come from the frame tokens; below 36rem the side arm becomes
 * a rail and the elbows reduce to caps. With `fill`, the frame takes the height of its host
 * and the content scrolls inside it.
 *
 * @slot - The frame's content.
 * @slot title - A heading shown in the header bar, at its capped end.
 * @slot nav - Navigation items for the side arm, usually `a.sf-block` elements.
 * @slot header - Extra header bar segments, between the first segment and the title.
 * @slot footer - Extra footer bar segments, before the end cap.
 *
 * @csspart frame - The size container.
 * @csspart elbow-top - The top elbow.
 * @csspart elbow-bottom - The bottom elbow.
 * @csspart header - The header bar.
 * @csspart sidebar - The side arm.
 * @csspart content - The content region.
 * @csspart footer - The footer bar.
 *
 * @cssprop --sf-frame-color - Fill of the elbows and the first bar segments. Defaults to primary.
 *
 * @tagname sf-frame
 */
export class SfFrame extends LitElement {
  static override properties = {
    frame: { type: String, reflect: true },
    navLabel: { type: String, attribute: 'nav-label' },
    landmarks: { type: Boolean, reflect: true },
    fill: { type: Boolean, reflect: true },
    hasTitle: { state: true },
  };

  static override styles = [
    sweepframeStyles,
    css`
      :host {
        display: block;
        min-block-size: 20rem;
      }

      :host([hidden]) {
        display: none;
      }

      .sf-frame {
        min-block-size: inherit;
      }

      .sf-frame__elbow,
      .sf-frame__header > .sf-bar__segment:first-child,
      .sf-frame__footer > .sf-bar__segment:first-child,
      .sf-bar__cap {
        background: var(--sf-frame-color, var(--sf-color-primary));
      }

      .sf-frame__content:focus-visible {
        outline: 2px solid var(--sf-color-focus);
        outline-offset: -2px;
      }

      /* Slotted nav items are light DOM, so the frame's flex rules reach them through ::slotted. */
      .sf-frame__sidebar ::slotted(*) {
        flex: 1 1 auto;
      }

      .sf-frame__sidebar ::slotted(.sf-frame__spacer) {
        flex-grow: 4;
      }

      @container sf-frame (inline-size < 36rem) {
        .sf-frame__sidebar ::slotted(*) {
          flex: 1 1 6rem;
        }

        .sf-frame__sidebar ::slotted(.sf-frame__spacer) {
          display: none;
        }
      }

      .sf-bar__title ::slotted(*) {
        margin: 0;
        font: inherit;
        letter-spacing: inherit;
        color: inherit;
      }
    `,
  ];

  declare frame: 'standard' | 'narrow' | undefined;
  declare navLabel: string;
  declare landmarks: boolean;
  /**
   * Fill the height of the host and scroll the content inside, so the bars and the side arm
   * stay in view. Give the host a height, for example `block-size: 100dvh`.
   */
  declare fill: boolean;
  declare hasTitle: boolean;

  constructor() {
    super();
    this.navLabel = 'Sections';
    this.landmarks = false;
    this.fill = false;
    this.hasTitle = false;
  }

  override updated(changed: Map<string, unknown>) {
    // The frame tokens key on data-sf-frame, so mirror the attribute onto the host.
    if (changed.has('frame')) {
      if (this.frame) this.dataset.sfFrame = this.frame;
      else delete this.dataset.sfFrame;
    }
  }

  private onTitleSlotChange(event: Event) {
    const slot = event.target as HTMLSlotElement;
    this.hasTitle = slot.assignedNodes({ flatten: true }).length > 0;
  }

  override render() {
    const content = html`<slot></slot>`;
    // A scrolling region has to be reachable from the keyboard.
    const scroll = this.fill ? '0' : nothing;
    return html`
      <div class=${this.fill ? 'sf-frame sf-frame--fill' : 'sf-frame'} part="frame">
        <div class="sf-frame__layout">
          <div class="sf-frame__elbow sf-frame__elbow--top" part="elbow-top"></div>
          <div class="sf-frame__header sf-bar" part="header" role=${this.landmarks ? 'banner' : nothing}>
            <span class="sf-bar__segment"></span>
            <slot name="header"></slot>
            <span class="sf-bar__title" ?hidden=${!this.hasTitle}>
              <slot name="title" @slotchange=${this.onTitleSlotChange}></slot>
            </span>
            <span class="sf-bar__cap"></span>
          </div>
          <nav class="sf-frame__sidebar" part="sidebar" aria-label=${this.navLabel}>
            <slot name="nav"></slot>
          </nav>
          ${
            this.landmarks
              ? html`<main class="sf-frame__content" part="content" tabindex=${scroll}>${content}</main>`
              : html`<div class="sf-frame__content" part="content" tabindex=${scroll}>${content}</div>`
          }
          <div class="sf-frame__elbow sf-frame__elbow--bottom" part="elbow-bottom"></div>
          <div class="sf-frame__footer sf-bar" part="footer">
            <span class="sf-bar__segment"></span>
            <slot name="footer"></slot>
            <span class="sf-bar__cap"></span>
          </div>
        </div>
      </div>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'sf-frame': SfFrame;
  }
}

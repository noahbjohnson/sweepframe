import { css, html, LitElement, nothing } from 'lit';
import { sweepframeStyles } from './styles.js';

let uid = 0;

/**
 * A frame: a side arm of navigation joined by elbows to a header bar and a footer bar,
 * bounding the content. Sizes come from the frame tokens; below 36rem the side arm becomes
 * a rail and the elbows reduce to caps. With `fill`, the frame takes the height of its host
 * and the content scrolls inside it. When collapsible, the title becomes a disclosure button
 * that collapses the frame to its navigation, which stays in view as a row between the bars.
 *
 * @slot - The frame's content.
 * @slot title - A heading shown in the header bar, at its capped end. When collapsible, it is the label of a button, so keep links and controls out of it.
 * @slot nav - Navigation items for the side arm, usually `a.sf-block` elements.
 * @slot header - Extra header bar segments, between the first segment and the title.
 * @slot footer - Extra footer bar segments, before the end cap.
 *
 * @csspart frame - The size container.
 * @csspart elbow-top - The top elbow.
 * @csspart elbow-bottom - The bottom elbow.
 * @csspart header - The header bar.
 * @csspart sidebar - The side arm.
 * @csspart toggle - The button around the title that collapses the frame, when collapsible.
 * @csspart content - The content region.
 * @csspart footer - The footer bar.
 *
 * @slot upper - Content of the upper region of a split frame.
 * @slot upper-nav - Blocks for the upper region's part of the side arm.
 * @csspart upper - The upper region of a split frame.
 *
 * @fires toggle - When the user collapses or expands the frame. A collapsible panel inside the frame fires the same event and it bubbles, so check `event.target`.
 *
 * @cssprop --sf-frame-color - Fill of the elbows and the first bar segments. Defaults to primary.
 * @cssprop --sf-frame-upper-color - The same for the upper region of a split frame. Defaults to secondary.
 *
 * @tagname sf-frame
 */
export class SfFrame extends LitElement {
  static override properties = {
    frame: { type: String, reflect: true },
    navLabel: { type: String, attribute: 'nav-label' },
    landmarks: { type: Boolean, reflect: true },
    fill: { type: Boolean, reflect: true },
    split: { type: Boolean, reflect: true },
    reveal: { type: Boolean, reflect: true },
    collapsible: { type: Boolean, reflect: true },
    collapsed: { type: Boolean, reflect: true },
    upperLabel: { type: String, attribute: 'upper-label' },
    hasTitle: { state: true },
    titleLevel: { state: true },
    titleText: { state: true },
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

      /* Collapsed, the frame is as tall as its navigation, whatever height the page gave it. */
      :host([collapsible][collapsed]:not([split])) {
        block-size: auto !important;
        min-block-size: 0 !important;
      }

      .sf-frame__elbow,
      .sf-frame__header > .sf-bar__segment:first-child,
      .sf-frame__footer > .sf-bar__segment:first-child,
      .sf-bar__cap {
        background: var(--sf-frame-color, var(--sf-color-primary));
      }

      /* The upper region of a split frame can take its own color. */
      .upper {
        --sf-frame-color: var(--sf-frame-upper-color, var(--sf-color-secondary));
      }

      /* Each region is at least as tall as its content; the main one takes what is left. */
      .sf-split {
        grid-template-rows: minmax(min-content, 0.38fr) minmax(min-content, 1fr);
        min-block-size: inherit;
      }

      .sf-split > .sf-frame {
        min-block-size: 0;
      }

      /* With fill, the frame keeps the host's height and the main region scrolls. */
      :host([fill]) .sf-split {
        grid-template-rows: minmax(0, 0.38fr) minmax(0, 1fr);
        block-size: 100%;
      }

      .upper-filler {
        background: var(--sf-frame-color);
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

      @container sf-frame (inline-size >= 36rem) {
        .sf-frame--collapsed .sf-frame__sidebar ::slotted(*) {
          flex: 0 1 9rem;
        }

        .sf-frame--collapsed .sf-frame__sidebar ::slotted(.sf-frame__spacer) {
          flex: 4 1 0;
        }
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

  /** The frame geometry for this frame: `standard` or `narrow`. Unset, it follows `data-sf-frame`. */

  declare frame: 'standard' | 'narrow' | undefined;
  /** Accessible name of the side arm navigation. */
  declare navLabel: string;
  /** Make the header a banner landmark and the content the main landmark. Use it when the frame is the page layout. */
  declare landmarks: boolean;
  /**
   * Fill the height of the host and scroll the content inside, so the bars and the side arm
   * stay in view. Give the host a height, for example `block-size: 100dvh`.
   */
  declare fill: boolean;
  /**
   * Two regions sharing the side arm: a short upper one for the title and a summary, and
   * the main one below, joined by facing elbows and thinner bars. The upper region takes
   * the `upper` and `upper-nav` slots.
   */
  declare split: boolean;
  /** Light the frame's parts one after another when it first appears. Off under reduced motion. */
  declare reveal: boolean;
  /**
   * Make the title a button that collapses the frame to its navigation and opens it again.
   * Without a title there is no button, and only `collapsed` changes the state. It has no
   * effect on a split frame.
   */
  declare collapsible: boolean;
  /** Whether a collapsible frame is collapsed to its navigation. */
  declare collapsed: boolean;
  /** Accessible name of the upper region's side arm, when it has links. */
  declare upperLabel: string;
  declare hasTitle: boolean;
  /** Level of the heading in the title slot, or 0 when the title is not a heading. */
  declare titleLevel: number;
  declare titleText: string;
  private titleObserver?: MutationObserver;

  private readonly contentId = `sf-frame-content-${++uid}`;
  /** Set once the frame has been collapsed or expanded, so reveal does not play again. */
  private revealed = false;

  constructor() {
    super();
    this.navLabel = 'Sections';
    this.landmarks = false;
    this.fill = false;
    this.split = false;
    this.reveal = false;
    this.collapsible = false;
    this.collapsed = false;
    this.upperLabel = 'Summary sections';
    this.hasTitle = false;
    this.titleLevel = 0;
    this.titleText = '';
  }

  override willUpdate(changed: Map<string, unknown>) {
    if (this.hasUpdated && changed.has('collapsed')) this.revealed = true;
  }

  override updated(changed: Map<string, unknown>) {
    // The frame tokens key on data-sf-frame, so mirror the attribute onto the host.
    if (changed.has('frame')) {
      if (this.frame) this.dataset.sfFrame = this.frame;
      else delete this.dataset.sfFrame;
    }
  }

  private onTitleSlotChange(event: Event) {
    const title = (event.target as HTMLSlotElement).assignedElements({ flatten: true });
    this.hasTitle = title.length > 0;
    this.readTitle(title);
    // The button's name is a copy of the title, so it has to follow the title's text.
    this.titleObserver?.disconnect();
    this.titleObserver = new MutationObserver(() => this.readTitle(title));
    for (const element of title) {
      this.titleObserver.observe(element, { childList: true, characterData: true, subtree: true });
    }
  }

  private readTitle(title: Element[]) {
    this.titleText = title.map((element) => element.textContent?.trim()).join(' ');
    const heading = title.find((element) =>
      element.matches('h1, h2, h3, h4, h5, h6, [role="heading"]'),
    );
    const level =
      heading?.getAttribute('aria-level') ?? heading?.localName.match(/^h([1-6])$/)?.[1];
    this.titleLevel = heading ? Number(level ?? 2) : 0;
  }

  private toggle() {
    this.collapsed = !this.collapsed;
    this.dispatchEvent(new Event('toggle', { bubbles: true, composed: true }));
  }

  /**
   * The title. When collapsible, it is a button inside a heading of the title's own level.
   * Browsers disagree on whether a heading inside a button counts, so the slotted one is
   * hidden from assistive technology and the button carries its text: one heading everywhere.
   */
  private titleBar() {
    const slot = html`<slot name="title" @slotchange=${this.onTitleSlotChange}></slot>`;
    if (!this.collapsible || this.split) {
      return html`<span class="sf-bar__title" ?hidden=${!this.hasTitle}>${slot}</span>`;
    }
    return html`<span
      class="sf-bar__title"
      role=${this.titleLevel ? 'heading' : nothing}
      aria-level=${this.titleLevel || nothing}
      ?hidden=${!this.hasTitle}
      ><button
        class="sf-bar__toggle"
        part="toggle"
        type="button"
        aria-expanded=${this.collapsed ? 'false' : 'true'}
        aria-label=${this.titleText || nothing}
        aria-controls=${this.contentId}
        @click=${this.toggle}
      >
        <span aria-hidden=${this.titleText ? 'true' : nothing}>${slot}</span>
      </button></span
    >`;
  }

  private header() {
    return html`<div class="sf-frame__elbow sf-frame__elbow--top" part="elbow-top"></div>
      <div class="sf-frame__header sf-bar" part="header" role=${this.landmarks ? 'banner' : nothing}>
        <span class="sf-bar__segment"></span>
        <slot name="header"></slot>
        ${this.titleBar()}
        <span class="sf-bar__cap"></span>
      </div>`;
  }

  /** A thin bar with no title, used where the two regions of a split frame face each other. */
  private plainBar(position: 'top' | 'bottom') {
    const part = position === 'top' ? 'header' : 'footer';
    return html`<div class="sf-frame__elbow sf-frame__elbow--${position}"></div>
      <div class="sf-frame__${part} sf-bar">
        <span class="sf-bar__segment"></span>
        <span class="sf-bar__cap"></span>
      </div>`;
  }

  private footer() {
    return html`<div class="sf-frame__elbow sf-frame__elbow--bottom" part="elbow-bottom"></div>
      <div class="sf-frame__footer sf-bar" part="footer">
        <span class="sf-bar__segment"></span>
        <slot name="footer"></slot>
        <span class="sf-bar__cap"></span>
      </div>`;
  }

  private sidebar() {
    return html`<nav class="sf-frame__sidebar" part="sidebar" aria-label=${this.navLabel}>
      <slot name="nav"></slot>
    </nav>`;
  }

  private main() {
    const content = html`<slot></slot>`;
    // A scrolling region has to be reachable from the keyboard.
    const scroll = this.fill ? '0' : nothing;
    return html`${this.sidebar()}
      ${
        this.landmarks
          ? html`<main class="sf-frame__content" part="content" id=${this.contentId} tabindex=${scroll}>${content}</main>`
          : html`<div class="sf-frame__content" part="content" id=${this.contentId} tabindex=${scroll}>${content}</div>`
      }`;
  }

  override render() {
    const collapsed = this.collapsible && this.collapsed && !this.split;
    const frame = `sf-frame ${this.fill ? 'sf-frame--fill' : ''} ${collapsed ? 'sf-frame--collapsed' : ''}`;
    const layout = `sf-frame__layout ${this.reveal && !this.revealed ? 'sf-reveal' : ''}`;
    if (!this.split) {
      return html`<div class=${frame} part="frame">
        <div class=${layout}>${this.header()} ${this.main()} ${this.footer()}</div>
      </div>`;
    }
    return html`<div class="sf-split" part="split">
      <div class="sf-frame upper" part="upper">
        <div class=${layout}>
          ${this.header()}
          <div class="sf-frame__sidebar" part="upper-sidebar" role="group" aria-label=${this.upperLabel}>
            <slot name="upper-nav">
              <span class="sf-block sf-frame__spacer upper-filler" aria-hidden="true"></span>
            </slot>
          </div>
          <div class="sf-frame__content" part="upper-content"><slot name="upper"></slot></div>
          ${this.plainBar('bottom')}
        </div>
      </div>
      <div class=${frame} part="frame">
        <div class=${layout}>${this.plainBar('top')} ${this.main()} ${this.footer()}</div>
      </div>
    </div>`;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'sf-frame': SfFrame;
  }
}

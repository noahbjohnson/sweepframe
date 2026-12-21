import { css, html, LitElement } from 'lit';
import { sweepframeStyles } from './styles.js';

/** A small deterministic generator, so a given seed always draws the same numbers. */
function generator(seed: number) {
  let state = seed >>> 0 || 1;
  return () => {
    state ^= state << 13;
    state ^= state >>> 17;
    state ^= state << 5;
    return (state >>> 0) / 4294967296;
  };
}

/**
 * A decorative data cascade: columns of numerals that change, as on the consoles. It is
 * hidden from assistive technology and carries no information.
 *
 * It keeps changing for as long as it is shown. It never changes for anyone who asks for
 * reduced motion, and it holds still while `paused` is set or while it sits inside an
 * element with `data-sf-motion="paused"`. Set `settle` to make it stop by itself after
 * five seconds.
 *
 * @csspart cascade - The grid of columns.
 *
 * @tagname sf-data-cascade
 */
export class SfDataCascade extends LitElement {
  static override properties = {
    columns: { type: Number, reflect: true },
    rows: { type: Number, reflect: true },
    seed: { type: Number, reflect: true },
    continuous: { type: Boolean, reflect: true },
    settle: { type: Boolean, reflect: true },
    paused: { type: Boolean, reflect: true },
    cells: { state: true },
  };

  static override styles = [
    sweepframeStyles,
    css`
      :host {
        display: block;
        overflow: hidden;
      }

      :host([hidden]) {
        display: none;
      }
    `,
  ];

  /** Number of columns. */
  declare columns: number;
  /** Numerals per column. */
  declare rows: number;
  /** Seed for the numbers, so a page draws the same cascade every time. */
  declare seed: number;
  /** No longer needed: the cascade is continuous unless `settle` is set. */
  declare continuous: boolean;
  /** Stop changing after five seconds. */
  declare settle: boolean;
  /** Stop changing. */
  declare paused: boolean;
  declare cells: string[][];

  private random = generator(1);
  private timer: number | undefined;
  private stopAt = 0;

  constructor() {
    super();
    this.columns = 6;
    this.rows = 8;
    this.seed = 47;
    this.continuous = false;
    this.settle = false;
    this.paused = false;
    this.cells = [];
  }

  override connectedCallback() {
    super.connectedCallback();
    this.inert = true;
    this.setAttribute('aria-hidden', 'true');
    this.stopAt = performance.now() + 5000;
    this.start();
  }

  override disconnectedCallback() {
    super.disconnectedCallback();
    this.stop();
  }

  override willUpdate(changed: Map<string, unknown>) {
    if (changed.has('seed') || changed.has('columns') || changed.has('rows')) {
      this.random = generator(this.seed);
      this.cells = Array.from({ length: this.columns }, (_, column) =>
        Array.from({ length: this.rows }, () => this.number(column)),
      );
    }
    if (changed.has('paused') || changed.has('settle')) {
      if (changed.has('settle')) this.stopAt = performance.now() + 5000;
      if (this.paused) this.stop();
      else this.start();
    }
  }

  /** Columns get a characteristic width; numbers within a column vary a little. */
  private number(column: number) {
    const width = 2 + ((column * 3 + this.seed) % 5);
    const digits = Math.max(1, width - Math.floor(this.random() * 2));
    return Math.floor(this.random() * 10 ** digits)
      .toString()
      .padStart(Math.min(digits, 2), '0');
  }

  private start() {
    if (this.timer !== undefined || this.paused) return;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    this.timer = window.setInterval(() => this.tick(), 180);
  }

  private stop() {
    if (this.timer !== undefined) window.clearInterval(this.timer);
    this.timer = undefined;
  }

  private tick() {
    if (this.settle && performance.now() >= this.stopAt) {
      this.stop();
      return;
    }
    // An ancestor can pause every loop on the page.
    if (getComputedStyle(this).getPropertyValue('--sf-motion-play').trim() === 'paused') return;
    const column = Math.floor(this.random() * this.columns);
    const row = Math.floor(this.random() * this.rows);
    const next = this.cells.map((cells) => [...cells]);
    next[column][row] = this.number(column);
    this.cells = next;
  }

  override render() {
    return html`<div part="cascade" class="sf-cascade">
      ${this.cells.map(
        (cells) =>
          html`<div class="sf-cascade__column">${cells.map((cell) => html`<span>${cell}</span>`)}</div>`,
      )}
    </div>`;
  }
}

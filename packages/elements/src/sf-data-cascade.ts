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
 * Motion is limited so it never distracts for long (WCAG 2.2.2): it changes for five
 * seconds after it appears and then holds still. Set `continuous` to keep it changing, and
 * give users a way to pause it, for example by toggling `paused`. With reduced motion
 * requested, it never changes.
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
  /** Keep changing after the first five seconds. Pair it with a pause control. */
  declare continuous: boolean;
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
    if (changed.has('paused') || changed.has('continuous')) {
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
    if (!this.continuous && performance.now() >= this.stopAt) {
      this.stop();
      return;
    }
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

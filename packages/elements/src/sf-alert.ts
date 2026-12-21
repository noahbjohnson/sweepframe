import { css, html, LitElement } from 'lit';
import { sweepframeStyles } from './styles.js';

const levels = ['red', 'yellow', 'blue'] as const;
type Level = (typeof levels)[number];

const defaultLabels: Record<Level, string> = {
  red: 'Red alert',
  yellow: 'Yellow alert',
  blue: 'Blue alert',
};

/**
 * An alert banner (C8, C9). The state shows three ways, never by color alone: the label,
 * a pattern block that differs per level, and the color. Red and blue alerts announce
 * assertively when they appear (role=alert); yellow is a caution and announces politely
 * (role=status).
 *
 * To recolor a whole frame while an alert is active, set `data-sf-alert-frame="red"` or
 * `"blue"` on the frame or any ancestor. That is opt-in and separate from this element.
 *
 * @slot - The label. Defaults to "Red alert", "Yellow alert" or "Blue alert".
 * @csspart alert - The banner.
 * @csspart label - The label block.
 *
 * @tagname sf-alert
 */
export class SfAlert extends LitElement {
  static override properties = {
    level: { type: String, reflect: true },
    pulse: { type: Boolean, reflect: true },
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
    `,
  ];

  /** `red` (default), `yellow` (caution) or `blue`. */
  declare level: Level;
  /** Pulse the cap and pattern for as long as the alert is shown. Off under reduced motion. */
  declare pulse: boolean;

  constructor() {
    super();
    this.level = 'red';
    this.pulse = false;
  }

  private get safeLevel(): Level {
    return levels.includes(this.level) ? this.level : 'red';
  }

  override render() {
    const level = this.safeLevel;
    const modifier = level === 'yellow' ? 'caution' : level;
    const classes = `sf-alert sf-alert--${modifier}${this.pulse ? ' sf-alert--pulse' : ''}`;
    return html`<div
      part="alert"
      class=${classes}
      role=${level === 'yellow' ? 'status' : 'alert'}
    >
      <span class="sf-alert__cap" aria-hidden="true"></span>
      <span class="sf-alert__pattern" aria-hidden="true"></span>
      <span part="label" class="sf-alert__label"><slot>${defaultLabels[level]}</slot></span>
      <span class="sf-alert__cap sf-alert__cap--end" aria-hidden="true"></span>
    </div>`;
  }
}

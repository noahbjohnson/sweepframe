import { css, html, LitElement, nothing, svg } from 'lit';
import { sweepframeStyles } from './styles.js';

const tones = ['primary', 'secondary', 'tertiary', 'accent', 'neutral'] as const;
type Tone = (typeof tones)[number];

interface Wedge {
  source: Element;
  ring: number;
  from: number;
  to: number;
  inner: number;
  outer: number;
  tone: Tone;
  text: string;
  name: string;
  value: string;
  fixed: boolean;
  disabled: boolean;
  selected: boolean;
}

const radians = (degrees: number) => (degrees * Math.PI) / 180;
const number = (value: string | null, fallback: number) => {
  const parsed = Number.parseFloat(value ?? '');
  return Number.isFinite(parsed) ? parsed : fallback;
};
const toneOf = (value: string | null, fallback: Tone): Tone =>
  tones.includes(value as Tone) ? (value as Tone) : fallback;

/**
 * A radial dial: rings of wedge-shaped keys around a hub, like the round selectors on the
 * consoles. Put `sf-radial-ring` elements inside, each holding `sf-radial-key` elements;
 * the first ring is the innermost. A key can reach outward across several rings with
 * `depth`, which makes the fanned, lopsided dials. Leave the rings outside a deep key
 * `blank` over its span, or it will cover their keys. Anything in the `center` slot sits
 * on the hub, which grows to hold it; an `sf-dpad` there is sized to fit.
 *
 * The dial is one tab stop. Left and Right move along a ring, Up and Down move between
 * rings, Home and End jump to the ends of a ring, and Enter or Space presses the key.
 *
 * @slot - `sf-radial-ring` elements.
 * @slot center - Content for the hub, such as an `sf-dpad` or an `sf-readout`.
 * @fires sf-select - When a key is pressed. `detail.value` is the key's value and `detail.key` is its element.
 * @csspart dial - The drawing.
 * @csspart key - Each wedge.
 *
 * @cssprop --sf-radial-size - Diameter of the dial. Defaults to thirteen control heights. The dial never shrinks below what its rings and hub content need.
 *
 * @tagname sf-radial
 */
export class SfRadial extends LitElement {
  static override properties = {
    label: { type: String },
    hub: { type: Number },
    disabled: { type: Boolean, reflect: true },
    size: { state: true },
    current: { state: true },
    center: { state: true },
    travel: { state: true },
  };

  static override styles = [
    sweepframeStyles,
    css`
      :host {
        position: relative;
        display: inline-block;
        inline-size: var(--sf-radial-size, calc(var(--sf-control-height) * 13));
        max-inline-size: 100%;
        aspect-ratio: 1;
        vertical-align: middle;
      }

      :host([hidden]) {
        display: none;
      }

      svg {
        display: block;
        inline-size: 100%;
        block-size: 100%;
        overflow: visible;
        font-size: var(--sf-font-size-sm);
        letter-spacing: var(--sf-font-tracking);
        text-transform: uppercase;
      }

      .key {
        outline: none;
      }

      .key path {
        fill: var(--tone);
      }

      .key--live {
        cursor: pointer;
      }

      /*
       * Tracking adds space after the last letter too, which would pull centered text to
       * one side, so the text is nudged back by half of it.
       */
      .key text {
        translate: calc(var(--sf-font-tracking, 0em) / 2) 0;
        fill: var(--sf-color-surface);
        text-anchor: middle;
        dominant-baseline: central;
        pointer-events: none;
      }

      /*
       * Selected is marked by corner brackets inside the wedge as well as by a lighter
       * fill, so it does not rest on color alone.
       */
      .mark,
      .key .mark {
        fill: none;
        stroke: var(--sf-color-surface);
        stroke-width: 2;
        stroke-linecap: round;
        stroke-linejoin: round;
        pointer-events: none;
      }

      .key--selected .shape {
        fill: color-mix(in srgb, var(--tone) 70%, white);
      }

      .key--live:active .shape {
        filter: brightness(1.25);
      }

      .key:focus-visible .shape {
        stroke: var(--sf-color-focus);
        stroke-width: 3;
        paint-order: stroke;
      }

      .key--disabled {
        cursor: not-allowed;
      }

      .key--disabled .shape {
        fill: var(--sf-color-muted);
      }

      .key--disabled text {
        opacity: 0.6;
      }

      .hub {
        position: absolute;
        inset: 0;
        display: grid;
        place-items: center;
        pointer-events: none;
      }

      .hub ::slotted(*) {
        pointer-events: auto;
      }

      /* A pill on the hub centers its label, since it has no edge to anchor to. */
      :host {
        --sf-pill-justify: center;
      }

      /* Press flash: a key brightens at once when pressed and settles after release. */
      @media (prefers-reduced-motion: no-preference) {
        .key--live .shape {
          transition: filter 0.4s ease-out;
        }

        .key--live:active .shape {
          filter: brightness(1.5);
          transition-duration: 0s;
        }
      }

      @media (forced-colors: active) {
        .key .shape {
          fill: ButtonText;
        }

        .key text {
          fill: ButtonFace;
        }

        .mark {
          stroke: ButtonFace;
        }

        .key--selected .shape {
          fill: Highlight;
        }

        .key:focus-visible .shape {
          stroke: Highlight;
        }

        .key--disabled .shape {
          fill: GrayText;
        }
      }
    `,
  ];

  /** The accessible name of the dial, such as "Flight control". */
  declare label: string;
  /** The hub's share of the dial's radius, from 0 to 0.8. */
  declare hub: number;
  /** Disables every key. */
  declare disabled: boolean;
  declare size: number;
  declare current: number;
  declare center: number;
  declare travel: Wedge | null;

  private chosen: Wedge | null = null;
  private frame: number | undefined;

  private gap = 4;
  private reach = 1;
  private centered: ResizeObserver | undefined;

  private resizes: ResizeObserver | undefined;
  private changes: MutationObserver | undefined;

  constructor() {
    super();
    this.label = '';
    this.hub = 0.4;
    this.disabled = false;
    this.size = 312;
    this.current = -1;
    this.center = 0;
    this.travel = null;
  }

  override connectedCallback() {
    super.connectedCallback();
    this.resizes = new ResizeObserver(([entry]) => {
      const width = entry?.contentRect.width ?? 0;
      if (width > 0 && Math.abs(width - this.size) > 0.25) this.size = width;
    });
    this.resizes.observe(this);
    // Whatever sits on the hub is measured, so the hub is never smaller than it.
    this.centered = new ResizeObserver(() => this.measureCenter());
    // The rings and keys are read from the light DOM, so redraw when they change.
    this.changes = new MutationObserver((records) => {
      if (records.some((record) => record.target !== this)) this.requestUpdate();
      else if (records.some((record) => record.type === 'childList')) this.requestUpdate();
    });
    this.changes.observe(this, {
      attributes: true,
      childList: true,
      characterData: true,
      subtree: true,
    });
  }

  override disconnectedCallback() {
    super.disconnectedCallback();
    this.resizes?.disconnect();
    this.centered?.disconnect();
    this.changes?.disconnect();
    if (this.frame !== undefined) cancelAnimationFrame(this.frame);
  }

  private get hubShare() {
    return Math.min(0.8, Math.max(0, Number.isFinite(this.hub) ? this.hub : 0.4));
  }

  /** The hub's radius in pixels: its share of the dial, or enough to hold its content. */
  private get hubRadius() {
    const asked = (this.size / 2) * this.hubShare;
    return this.center > 0 ? Math.max(asked, (this.center + this.gap) / 2) : asked;
  }

  private measureCenter() {
    const items = [...this.querySelectorAll<HTMLElement>(':scope > [slot="center"]')];
    const widest = Math.max(
      0,
      ...items.map((item) => Math.max(item.offsetWidth, item.offsetHeight)),
    );
    if (Math.abs(widest - this.center) > 0.5) this.center = widest;
  }

  private onCenterChange() {
    this.centered?.disconnect();
    for (const item of this.querySelectorAll(':scope > [slot="center"]')) {
      this.centered?.observe(item);
    }
    this.measureCenter();
  }

  /** Lay the rings and keys out as wedges, in pixels of the drawing. */
  private wedges(): Wedge[] {
    const rings = [...this.querySelectorAll(':scope > sf-radial-ring')];
    const radius = this.size / 2;
    const hub = Math.min(this.hubRadius, radius * 0.9);
    // The dial's reach, in ring widths: the furthest any key extends.
    let reach = rings.length;
    rings.forEach((ring, index) => {
      for (const key of ring.querySelectorAll(':scope > sf-radial-key')) {
        reach = Math.max(reach, index + Math.max(1, number(key.getAttribute('depth'), 1)));
      }
    });
    this.reach = Math.max(1, reach);
    const band = (radius - hub) / this.reach;
    const wedges: Wedge[] = [];
    rings.forEach((ring, index) => {
      const keys = [...ring.querySelectorAll(':scope > sf-radial-key')];
      const start = number(ring.getAttribute('start'), 0);
      const sweep = Math.min(360, Math.max(0, number(ring.getAttribute('sweep'), 360)));
      const ringTone = toneOf(ring.getAttribute('tone'), 'tertiary');
      const spans = keys.map((key) => Math.max(0, number(key.getAttribute('span'), 1)));
      const total = spans.reduce((sum, span) => sum + span, 0) || 1;
      let at = start;
      keys.forEach((key, position) => {
        const from = at;
        at += (sweep * (spans[position] ?? 1)) / total;
        if (key.hasAttribute('blank')) return;
        const text = (key.textContent ?? '').trim();
        const inner = hub + band * index;
        wedges.push({
          source: key,
          ring: index,
          from,
          to: at,
          inner,
          outer: inner + band * Math.max(1, number(key.getAttribute('depth'), 1)),
          tone: toneOf(key.getAttribute('tone'), ringTone),
          text,
          name: key.getAttribute('label') || text,
          value: key.getAttribute('value') ?? text,
          fixed: key.hasAttribute('fixed'),
          disabled: this.disabled || key.hasAttribute('disabled'),
          selected: key.hasAttribute('selected'),
        });
      });
    });
    return wedges;
  }

  private point(radius: number, degrees: number) {
    const center = this.size / 2;
    const angle = radians(degrees);
    return `${(center + radius * Math.sin(angle)).toFixed(2)} ${(center - radius * Math.cos(angle)).toFixed(2)}`;
  }

  /** A wedge whose sides stay a constant gap from its neighbors at every radius. */
  private shape(wedge: Wedge, gap: number) {
    const inner = wedge.inner + gap / 2;
    const outer = wedge.outer - gap / 2;
    const inset = (radius: number) =>
      (Math.asin(Math.min(1, gap / 2 / Math.max(radius, 1))) * 180) / Math.PI;
    // A full circle cannot be drawn as one arc, so stop just short of it.
    const to = Math.min(wedge.to, wedge.from + 359.9);
    const large = (radius: number) => (to - wedge.from - 2 * inset(radius) > 180 ? 1 : 0);
    return [
      `M${this.point(outer, wedge.from + inset(outer))}`,
      `A${outer} ${outer} 0 ${large(outer)} 1 ${this.point(outer, to - inset(outer))}`,
      `L${this.point(inner, to - inset(inner))}`,
      `A${inner} ${inner} 0 ${large(inner)} 0 ${this.point(inner, wedge.from + inset(inner))}`,
      'Z',
    ].join('');
  }

  /**
   * The selected mark: four small corner brackets just inside the wedge. They sit at the
   * corners, so they never cross the text in the middle, however thin the wedge.
   */
  private mark(wedge: Wedge, gap: number) {
    const inset = gap + 8;
    const inner = wedge.inner + inset / 2;
    const outer = wedge.outer - inset / 2;
    if (outer <= inner) return '';
    const degrees = (length: number, radius: number) =>
      (length / Math.max(radius, 1)) * (180 / Math.PI);
    const edge = (radius: number) =>
      (Math.asin(Math.min(1, inset / 2 / Math.max(radius, 1))) * 180) / Math.PI;
    const to = Math.min(wedge.to, wedge.from + 359.9);
    const corner = (radius: number, other: number, at: number, sign: 1 | -1, otherAt: number) => {
      // Each bracket runs a short way along the arc and a short way along the side.
      const arc = Math.min(9, ((to - wedge.from) * Math.PI * radius) / 180 / 4);
      const side = Math.min(9, Math.abs(other - radius) / 4);
      const along = at + sign * degrees(arc, radius);
      const [x0, y0] = this.point(radius, at).split(' ').map(Number) as [number, number];
      const [x1, y1] = this.point(other, otherAt).split(' ').map(Number) as [number, number];
      const reach = side / Math.max(Math.hypot(x1 - x0, y1 - y0), 1);
      const down = `${(x0 + (x1 - x0) * reach).toFixed(2)} ${(y0 + (y1 - y0) * reach).toFixed(2)}`;
      return `M${this.point(radius, along)}A${radius} ${radius} 0 0 ${sign === 1 ? 0 : 1} ${this.point(radius, at)}L${down}`;
    };
    const startOuter = wedge.from + edge(outer);
    const endOuter = to - edge(outer);
    const startInner = wedge.from + edge(inner);
    const endInner = to - edge(inner);
    return [
      corner(outer, inner, startOuter, 1, startInner),
      corner(outer, inner, endOuter, -1, endInner),
      corner(inner, outer, startInner, 1, startOuter),
      corner(inner, outer, endInner, -1, endOuter),
    ].join('');
  }

  /**
   * How far out the text sits: at the wedge's center of area, which is further out than
   * the middle of its depth because a wedge is wider at the rim. A wedge that wraps more
   * than half the circle keeps the middle of its depth.
   */
  private centroid(wedge: Wedge) {
    const half = radians(Math.min(wedge.to - wedge.from, 360)) / 2;
    const { inner, outer } = wedge;
    if (half > Math.PI / 2 || outer <= inner) return (inner + outer) / 2;
    const area = ((2 / 3) * (outer ** 3 - inner ** 3)) / (outer ** 2 - inner ** 2);
    return Math.max((inner + outer) / 2, (area * Math.sin(half)) / half);
  }

  /**
   * When the choice moves from one key to another, the outline travels there: its angles
   * and depth are eased from the old key's to the new one's, the short way round.
   */
  private follow(selected: Wedge | null) {
    const from = this.chosen;
    this.chosen = selected;
    if (!from || !selected || from.source === selected.source) return;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (this.frame !== undefined) cancelAnimationFrame(this.frame);
    const turn = ((((selected.from - from.from) % 360) + 540) % 360) - 180;
    const span = (wedge: Wedge) => wedge.to - wedge.from;
    const began = performance.now();
    const step = (now: number) => {
      const t = Math.min(1, (now - began) / 320);
      const eased = 1 - (1 - t) ** 3;
      const mix = (a: number, b: number) => a + (b - a) * eased;
      const start = from.from + turn * eased;
      this.travel =
        t < 1
          ? {
              ...selected,
              from: start,
              to: start + mix(span(from), span(selected)),
              inner: mix(from.inner, selected.inner),
              outer: mix(from.outer, selected.outer),
            }
          : null;
      this.frame = t < 1 ? requestAnimationFrame(step) : undefined;
    };
    this.frame = requestAnimationFrame(step);
  }

  private press(wedge: Wedge) {
    if (wedge.disabled || wedge.fixed) return;
    this.dispatchEvent(
      new CustomEvent('sf-select', {
        detail: { value: wedge.value, key: wedge.source },
        bubbles: true,
        composed: true,
      }),
    );
  }

  private async focusKey(index: number) {
    this.current = index;
    await this.updateComplete;
    this.renderRoot.querySelector<SVGGElement>(`[data-index="${index}"]`)?.focus();
  }

  private onKeydown(event: KeyboardEvent, live: Wedge[], index: number) {
    const wedge = live[index];
    if (!wedge) return;
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      this.press(wedge);
      return;
    }
    const ring = live.map((_, at) => at).filter((at) => live[at]?.ring === wedge.ring);
    const place = ring.indexOf(index);
    let next: number | undefined;
    if (event.key === 'ArrowRight') next = ring[(place + 1) % ring.length];
    else if (event.key === 'ArrowLeft') next = ring[(place - 1 + ring.length) % ring.length];
    else if (event.key === 'Home') next = ring[0];
    else if (event.key === 'End') next = ring[ring.length - 1];
    else if (event.key === 'ArrowUp' || event.key === 'ArrowDown') {
      // Step to the nearest ring outward or inward that has keys, and to its key
      // closest in angle to this one.
      const step = event.key === 'ArrowUp' ? 1 : -1;
      const rings = [...new Set(live.map((other) => other.ring))].sort((a, b) => a - b);
      const target = rings[rings.indexOf(wedge.ring) + step];
      if (target !== undefined) {
        const middle = (wedge.from + wedge.to) / 2;
        const apart = (other: Wedge) => {
          const off = Math.abs(
            (((((other.from + other.to) / 2 - middle) % 360) + 540) % 360) - 180,
          );
          return off;
        };
        let best = Number.POSITIVE_INFINITY;
        live.forEach((other, at) => {
          if (other.ring === target && apart(other) < best) {
            best = apart(other);
            next = at;
          }
        });
      }
    } else return;
    event.preventDefault();
    if (next !== undefined && next !== index) this.focusKey(next);
  }

  override updated() {
    // An sf-dpad on the hub reads its size from this.
    this.style.setProperty(
      '--sf-dpad-size',
      `${Math.max(0, this.hubRadius * 2 - this.gap).toFixed(1)}px`,
    );
    // Never so small that a ring is thinner than a 24px target, or the hub's content
    // does not fit.
    const band = 24 + this.gap;
    const share = this.hubShare;
    const radius = Math.max(
      (this.reach * band) / (1 - share),
      (this.center > 0 ? (this.center + this.gap) / 2 : 0) + this.reach * band,
    );
    this.style.minInlineSize = `${Math.ceil(radius * 2)}px`;
  }

  override render() {
    const computed = Number.parseFloat(getComputedStyle(this).getPropertyValue('--sf-segment-gap'));
    const gap = Number.isFinite(computed) && computed > 0 ? computed : 4;
    this.gap = gap;
    const wedges = this.wedges();
    const picked = wedges.filter((wedge) => wedge.selected);
    const selected = picked.length === 1 ? (picked[0] ?? null) : null;
    if (selected?.source !== this.chosen?.source) queueMicrotask(() => this.follow(selected));
    else if (selected) this.chosen = selected;
    const live = wedges.filter((wedge) => !wedge.fixed);
    const stop = live[this.current] ? this.current : live.findIndex((wedge) => !wedge.disabled);
    return html`<svg
        part="dial"
        viewBox="0 0 ${this.size} ${this.size}"
        role="toolbar"
        aria-label=${this.label || nothing}
      >
        ${wedges.map((wedge) => {
          const index = live.indexOf(wedge);
          const middle = (wedge.from + wedge.to) / 2;
          const [x, y] = this.point(this.centroid(wedge), middle).split(' ');
          const classes = [
            'key',
            wedge.fixed ? '' : 'key--live',
            wedge.selected ? 'key--selected' : '',
            wedge.disabled ? 'key--disabled' : '',
          ]
            .filter(Boolean)
            .join(' ');
          const drawing = svg`<path class="shape" d=${this.shape(wedge, gap)}></path>
            ${wedge.selected && !this.travel ? svg`<path class="mark" d=${this.mark(wedge, gap)}></path>` : nothing}
            ${wedge.text ? svg`<text x=${x} y=${y} aria-hidden=${wedge.fixed ? nothing : 'true'}>${wedge.text}</text>` : nothing}`;
          if (wedge.fixed) {
            return svg`<g part="key" class=${classes} style="--tone:var(--sf-color-${wedge.tone})">${drawing}</g>`;
          }
          return svg`<g
            part="key"
            class=${classes}
            style="--tone:var(--sf-color-${wedge.tone})"
            role="button"
            tabindex=${index === stop ? 0 : -1}
            data-index=${index}
            aria-label=${wedge.name || nothing}
            aria-pressed=${wedge.selected ? 'true' : nothing}
            aria-disabled=${wedge.disabled ? 'true' : nothing}
            @click=${() => {
              this.current = index;
              this.press(wedge);
            }}
            @focus=${() => {
              this.current = index;
            }}
            @keydown=${(event: KeyboardEvent) => this.onKeydown(event, live, index)}
          >${drawing}</g>`;
        })}
        ${this.travel ? svg`<path class="mark mark--travel" d=${this.mark(this.travel, gap)}></path>` : nothing}
      </svg>
      <div class="hub"><slot name="center" @slotchange=${this.onCenterChange}></slot></div>
      <slot></slot>`;
  }
}

/**
 * One ring of an `sf-radial`. Its keys share the ring's sweep in proportion to their
 * `span`. A ring that sweeps less than a full turn leaves the rest of the circle open.
 *
 * @slot - `sf-radial-key` elements.
 *
 * @tagname sf-radial-ring
 */
export class SfRadialRing extends LitElement {
  static override properties = {
    start: { type: Number, reflect: true },
    sweep: { type: Number, reflect: true },
    tone: { type: String, reflect: true },
  };

  static override styles = css`
    :host {
      display: none;
    }
  `;

  /** Where the ring begins, in degrees clockwise from the top. */
  declare start: number;
  /** How much of the circle the ring covers, in degrees. */
  declare sweep: number;
  /** The color of the ring's keys, unless a key sets its own. */
  declare tone: Tone;

  constructor() {
    super();
    this.start = 0;
    this.sweep = 360;
    this.tone = 'tertiary';
  }

  override render() {
    return nothing;
  }
}

/**
 * One wedge of an `sf-radial-ring`. Its text is shown on the wedge and is its accessible
 * name unless `label` gives a fuller one.
 *
 * @slot - The short text shown on the wedge.
 *
 * @tagname sf-radial-key
 */
export class SfRadialKey extends LitElement {
  static override properties = {
    value: { type: String, reflect: true },
    label: { type: String, reflect: true },
    span: { type: Number, reflect: true },
    depth: { type: Number, reflect: true },
    tone: { type: String, reflect: true },
    selected: { type: Boolean, reflect: true },
    disabled: { type: Boolean, reflect: true },
    fixed: { type: Boolean, reflect: true },
    blank: { type: Boolean, reflect: true },
  };

  static override styles = css`
    :host {
      display: none;
    }
  `;

  /** The value reported by `sf-select`. Defaults to the key's text. */
  declare value: string | undefined;
  /** The accessible name, when the text on the wedge is not enough. */
  declare label: string | undefined;
  /** The key's share of the ring, relative to its neighbors. */
  declare span: number;
  /** How many ring widths the wedge reaches outward. */
  declare depth: number;
  /** The color of the wedge. Defaults to the ring's. */
  declare tone: Tone | undefined;
  /** Marks the key as the chosen one. */
  declare selected: boolean;
  /** Disables the key. */
  declare disabled: boolean;
  /** Draws the wedge as a plain shape that cannot be pressed. */
  declare fixed: boolean;
  /** Leaves the wedge's place empty. */
  declare blank: boolean;

  constructor() {
    super();
    this.span = 1;
    this.depth = 1;
    this.selected = false;
    this.disabled = false;
    this.fixed = false;
    this.blank = false;
  }

  override render() {
    return nothing;
  }
}

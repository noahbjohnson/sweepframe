# @sweepframe/tokens

## 0.4.0

### Minor Changes

- 55f0ace: Add a density option. `data-sf-density="compact"`, `"standard"` or `"comfortable"` sets how tightly controls and content are packed, on any element and independently of theme and frame. Compact brings gaps closer, narrows pills and shrinks text by a tenth while keeping controls at the 24px minimum height. Comfortable makes controls half as tall again with looser spacing, for touch screens. The frame's bars, side arm and elbows do not change. Standard is the default and looks as before.

## 0.3.1

### Patch Changes

- b4b487a: Add search keywords to the package metadata.

## 0.3.0

### Minor Changes

- 7371d0c: Add alerts and the data cascade.
  
  - `sf-alert` and the `.sf-alert` primitive: red, yellow and blue alert banners. Each level has its own label and pattern, so the state never rests on color. Red and blue announce assertively, yellow politely. An optional `pulse` stops within five seconds and is off under reduced motion.
  - `data-sf-alert-frame="red"` or `"blue"` recolors everything inside it in red and white or blue and white, the way the bridge consoles changed during an alert. It is opt-in.
  - `sf-data-cascade` and the `.sf-cascade` primitive: decorative columns of numerals, hidden from assistive technology. They change for five seconds and then hold still, never change under reduced motion, and can run continuously with a `paused` control.

## 0.2.0

### Minor Changes

- 9c73695: Add color themes and rename eras to frames.
  
  - Seven themes, set with `data-sf-theme` on any element: Relics (the default orange and lilac), Haven, All Good Things, Emissary, Tapestry, Qpid and Bynar (high contrast, 7:1 text). Themes nest, and a themed region paints its own surface.
  - Breaking: `data-sf-era` is now `data-sf-frame`, with values `standard` (was `late`) and `narrow` (was `early`). The `era` attribute on `sf-frame` is now `frame`. The token files `era-late.json` and `era-early.json` are now `frame-standard.json` and `frame-narrow.json`.
  - Breaking: `.sf-role-mauve` is now `.sf-role-muted`, backed by the new `--sf-color-muted` role so each theme sets its own darker tier.
  - New `@sweepframe/tokens/themes.json` export with every theme's color roles.

## 0.1.0

### Minor Changes

- 276a50f: First public release. Tokens for color roles and two eras of frame geometry; a CSS layer with frames, split frames, elbows, bars, pills, blocks, panels and readouts; and web components for the frame, button, button group, tabs, toggle, panel, readout, elbow and bar. Every element is tested for keyboard use, WCAG 2.2 AA and appearance in Chromium, Firefox and WebKit.

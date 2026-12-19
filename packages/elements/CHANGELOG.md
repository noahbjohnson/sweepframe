# @sweepframe/elements

## 0.4.0

### Minor Changes

- e9e37f4: Add elements and classes for showing content and data inside a frame.
  
  - `sf-viewport`: a window for a picture, video or drawing, with a caption, optional side brackets and an optional reference grid.
  - `sf-meter`: a value as a bar on a ruled track with its label and number; several in an `sf-meter-group` make a bar chart.
  - `sf-plot` and `sf-plot-point`: a ruled field with labeled points placed by coordinates, read by screen readers as a list.
  - `.sf-table`: a native table as columns of caps text, with current and alert rows.
  - `.sf-fields` and `.sf-record-title`: a record's label and value pairs and its title.
  - `.sf-status`: a single large status line.
  - `.sf-quad`: four windows in a 2 by 2 grid.
  - `sf-dpad`: a round direction pad of four arrow keys around an optional center key, driven by click, hold or the arrow keys.
- ed0cd10: Add a fill layout for app shells: `<sf-frame fill>` (or `.sf-frame--fill`) keeps the height of its container and scrolls the content inside, so the bars and side arm stay in view. The scrolling content can be focused from the keyboard. In the collapsed layout the frame grows with its content as before.
- 4fc4bb2: Add framework support, generated from the Custom Elements Manifest.
  
  - `@sweepframe/react`: typed React components for every element, with events as handler props (`onChange`, `onSfChange`, `onToggle`). Works with React 18 and 19, and renders props as attributes on the server.
  - `@sweepframe/elements/vue`, `/svelte`, `/solid` and `/preact`: type declarations for Vue templates, Svelte markup, and Solid 2 and Preact JSX.

### Patch Changes

- Updated dependencies [e9e37f4]
- Updated dependencies [ed0cd10]
  - @sweepframe/css@0.4.0

## 0.3.1

### Patch Changes

- abeed88: Ship a Custom Elements Manifest (`custom-elements.json`, linked from the `customElements` field) so editors and Storybook know each element's attributes, slots and parts.
- b4b487a: Add search keywords to the package metadata.
- Updated dependencies [b4b487a]
  - @sweepframe/css@0.3.1

## 0.3.0

### Minor Changes

- 7371d0c: Add alerts and the data cascade.
  
  - `sf-alert` and the `.sf-alert` primitive: red, yellow and blue alert banners. Each level has its own label and pattern, so the state never rests on color. Red and blue announce assertively, yellow politely. An optional `pulse` stops within five seconds and is off under reduced motion.
  - `data-sf-alert-frame="red"` or `"blue"` recolors everything inside it in red and white or blue and white, the way the bridge consoles changed during an alert. It is opt-in.
  - `sf-data-cascade` and the `.sf-cascade` primitive: decorative columns of numerals, hidden from assistive technology. They change for five seconds and then hold still, never change under reduced motion, and can run continuously with a `paused` control.

### Patch Changes

- 65d74e6: Mark the current page on `.sf-block` navigation: a block with `aria-current` shows a notch in the surface color on its inner edge, so the state does not rest on color.
- Updated dependencies [7371d0c]
- Updated dependencies [65d74e6]
  - @sweepframe/css@0.3.0

## 0.2.0

### Minor Changes

- 9c73695: Add color themes and rename eras to frames.
  
  - Seven themes, set with `data-sf-theme` on any element: Relics (the default orange and lilac), Haven, All Good Things, Emissary, Tapestry, Qpid and Bynar (high contrast, 7:1 text). Themes nest, and a themed region paints its own surface.
  - Breaking: `data-sf-era` is now `data-sf-frame`, with values `standard` (was `late`) and `narrow` (was `early`). The `era` attribute on `sf-frame` is now `frame`. The token files `era-late.json` and `era-early.json` are now `frame-standard.json` and `frame-narrow.json`.
  - Breaking: `.sf-role-mauve` is now `.sf-role-muted`, backed by the new `--sf-color-muted` role so each theme sets its own darker tier.
  - New `@sweepframe/tokens/themes.json` export with every theme's color roles.

### Patch Changes

- Updated dependencies [9c73695]
  - @sweepframe/css@0.2.0

## 0.1.0

### Minor Changes

- 276a50f: First public release. Tokens for color roles and two eras of frame geometry; a CSS layer with frames, split frames, elbows, bars, pills, blocks, panels and readouts; and web components for the frame, button, button group, tabs, toggle, panel, readout, elbow and bar. Every element is tested for keyboard use, WCAG 2.2 AA and appearance in Chromium, Firefox and WebKit.

### Patch Changes

- Updated dependencies [276a50f]
  - @sweepframe/css@0.1.0

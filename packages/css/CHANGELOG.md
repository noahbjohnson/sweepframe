# @sweepframe/css

## 0.2.0

### Minor Changes

- 9c73695: Add color themes and rename eras to frames.
  
  - Seven themes, set with `data-sf-theme` on any element: Relics (the default orange and lilac), Haven, All Good Things, Emissary, Tapestry, Qpid and Bynar (high contrast, 7:1 text). Themes nest, and a themed region paints its own surface.
  - Breaking: `data-sf-era` is now `data-sf-frame`, with values `standard` (was `late`) and `narrow` (was `early`). The `era` attribute on `sf-frame` is now `frame`. The token files `era-late.json` and `era-early.json` are now `frame-standard.json` and `frame-narrow.json`.
  - Breaking: `.sf-role-mauve` is now `.sf-role-muted`, backed by the new `--sf-color-muted` role so each theme sets its own darker tier.
  - New `@sweepframe/tokens/themes.json` export with every theme's color roles.

### Patch Changes

- Updated dependencies [9c73695]
  - @sweepframe/tokens@0.2.0

## 0.1.0

### Minor Changes

- 276a50f: First public release. Tokens for color roles and two eras of frame geometry; a CSS layer with frames, split frames, elbows, bars, pills, blocks, panels and readouts; and web components for the frame, button, button group, tabs, toggle, panel, readout, elbow and bar. Every element is tested for keyboard use, WCAG 2.2 AA and appearance in Chromium, Firefox and WebKit.

### Patch Changes

- Updated dependencies [276a50f]
  - @sweepframe/tokens@0.1.0

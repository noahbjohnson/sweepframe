# @sweepframe/elements

## 0.7.0

### Minor Changes

- 905ff01: A collapsible frame now collapses the way a panel does: its title in the header bar is the button, at every size, and the side arm holds only the navigation. The title keeps its heading level.
  
  If you used the collapsible frame from 0.6.0:
  
  - `toggle-label` (`toggleLabel` in JavaScript and React) is gone. The title names the button, so give a collapsible frame a title. Without one there is no button, as on a panel, and only `collapsed` changes the state. Keep links and controls out of the title.
  - The `toggle` part is still the button, which is now in the title. Check any `::part(toggle)` styles made for a block on the side arm.
  - In plain CSS, `.sf-frame__toggle` is gone. Put a `<button class="sf-bar__toggle" aria-expanded="…">` inside the `.sf-bar__title`. `.sf-frame--collapsed`, `collapsed` and the `toggle` event work as before.
  
  `.sf-bar__toggle` is new and is the same button `sf-panel` uses, so a panel made from the CSS classes can use it too. In right-to-left text the open marker on a panel now points down instead of up.

### Patch Changes

- Updated dependencies [905ff01]
  - @sweepframe/css@0.7.0

## 0.6.0

### Minor Changes

- 03e928e: Add a collapsible frame. `<sf-frame collapsible>` puts a button on the side arm that collapses the frame to its navigation: the content goes, and the links stay in view as a row between the two bars. `collapsed` sets the state, `toggle-label` names the button, and `toggle` fires when the user changes it. In plain CSS, use `.sf-frame--collapsed` with a `.sf-frame__toggle` button; it also works on the upper region of an `.sf-split`.

### Patch Changes

- dc87ac3: Custom properties set on an element now reach inside it. `--sf-hook-arm`, `--sf-hook-bar`, `--sf-sweep-arm`, `--sf-sweep-bar`, `--sf-elbow-arm`, `--sf-elbow-bar`, `--sf-panel-color`, `--sf-callout-run` and `--sf-callout-rise` were documented but had no effect when set on the element itself.
- Updated dependencies [03e928e]
- Updated dependencies [dc87ac3]
  - @sweepframe/css@0.6.0

## 0.5.0

### Minor Changes

- d921656: Add more compound layouts from the console displays.
  
  - `<sf-frame split>`: two regions sharing the side arm, a short upper one (the `upper` and `upper-nav` slots, colored by `--sf-frame-upper-color`) and the main one, joined by facing elbows and thinner bars.
  - `sf-callout`: a label joined to a point on a picture by a right-angled leader line, placed in the new `overlay` slot of `sf-viewport`.
  - `.sf-strip`: the status strip of blocks and large numerals that sits under a display.
  - `.sf-keys`: a numbered key column.
  - `.sf-wall`: several panels side by side between two shared bars.
- 55f0ace: Add a density option. `data-sf-density="compact"`, `"standard"` or `"comfortable"` sets how tightly controls and content are packed, on any element and independently of theme and frame. Compact brings gaps closer, narrows pills and shrinks text by a tenth while keeping controls at the 24px minimum height. Comfortable makes controls half as tall again with looser spacing, for touch screens. The frame's bars, side arm and elbows do not change. Standard is the default and looks as before.
- 0175b1a: Add `sf-hook`, an elbow that wraps content in its inner corner; hooks of opposite hands sit back to back and nest inside each other to build interlocking consoles. Add `.sf-key-grid`, a bank of short pills with numerals set among them, and `.sf-surface`, a wrapping row of console regions. Elbows no longer show a faint seam beside the inner curve at fractional sizes.
- 4cccf5c: Motion now loops. `sf-data-cascade` keeps changing (set `settle` for the old five-second stop; `continuous` is no longer needed), and an alert's `pulse` runs for as long as the alert is shown. New loops: `scan` on `sf-viewport`, `sweep` on `sf-plot`, `.sf-strip--chase` and `.sf-status--blink`. Every loop is off under reduced motion, pauses inside `data-sf-motion="paused"`, and cycles no faster than once a second. Pages that must meet WCAG 2.2.2 should offer that pause.
- b04459e: Add one-shot motion: `reveal` on `sf-frame` and the `.sf-reveal` class light parts one after another on load; pills, blocks, direction pad keys and dial keys flash when pressed; `.sf-typed` and `.sf-table--typed` type text in; and a dial's selection outline travels from the old key to the new one. All of it is off under reduced motion.
- 1cd9db8: Add `sf-radial`, a dial of wedge-shaped keys in rings around a hub, with `sf-radial-ring` and `sf-radial-key`. A key can reach outward across several rings and a ring can sweep part of the circle, which makes the fanned dials; a direction pad in the `center` slot is sized to fit. The direction pad's keys now read as one cross that reaches close to the rim.
- 7d9b49b: Add `sf-sweep`, one continuous S-shaped band joining two regions, and `side="end"` on `sf-panel`, which puts the bracket after the content. A dial's hub now grows to hold whatever is in its center slot, and a dial never shrinks below what its rings need for 24px targets. A direction pad's keys always take a color that stands apart from its disc. Key grid columns no longer shrink below their keys, and a panel's inner curves are drawn correctly in right-to-left text.
- 55f0ace: Add `sf-quad`, a four-up display: four windows, each in its own small frame of an arm, an elbow and a thin bar, mirrored so the elbows sweep toward the center. Arms take blocks through the `first-arm` to `fourth-arm` slots. `plain` gives the minimal form, a simple cross with no arms, for the most display area. The CSS equivalent is `.sf-quad__grid--swept` with four `.sf-quadrant` elements; the plain `.sf-quad` cross from 0.4.0 still works.

### Patch Changes

- 52b5047: Center the direction pad's keys on its disc. At the default size the keys could not shrink to fit and pushed the cross about 4px down and toward the end edge. The pad is now five control heights across by default, its margin and gap scale with its size, and `--sf-dpad-size` set on the element is respected (it was being overridden).
  
  Also keep a `fill` frame's page from growing behind it: visually hidden text inside long scrolled content could stretch the document and add a second scrollbar.
- b7532d4: Keep a panel's heading clear of the bracket's inner curve. On a panel only as wide as a narrow body, the top rail shrank to nothing and the heading (and the collapse marker) sat on top of the curve. The rail now always runs past the curve before the heading starts.
- Updated dependencies [d921656]
- Updated dependencies [55f0ace]
- Updated dependencies [52b5047]
- Updated dependencies [0175b1a]
- Updated dependencies [4cccf5c]
- Updated dependencies [b04459e]
- Updated dependencies [b7532d4]
- Updated dependencies [1cd9db8]
- Updated dependencies [7d9b49b]
- Updated dependencies [55f0ace]
  - @sweepframe/css@0.5.0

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

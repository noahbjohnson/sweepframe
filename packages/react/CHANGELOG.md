# @sweepframe/react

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
- Updated dependencies [4fc4bb2]
  - @sweepframe/elements@0.4.0

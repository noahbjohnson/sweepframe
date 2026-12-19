---

"@sweepframe/tokens": minor
"@sweepframe/css": minor
"@sweepframe/elements": minor
---

Add color themes and rename eras to frames.

- Seven themes, set with `data-sf-theme` on any element: Relics (the default orange and lilac), Haven, All Good Things, Emissary, Tapestry, Qpid and Bynar (high contrast, 7:1 text). Themes nest, and a themed region paints its own surface.
- Breaking: `data-sf-era` is now `data-sf-frame`, with values `standard` (was `late`) and `narrow` (was `early`). The `era` attribute on `sf-frame` is now `frame`. The token files `era-late.json` and `era-early.json` are now `frame-standard.json` and `frame-narrow.json`.
- Breaking: `.sf-role-mauve` is now `.sf-role-muted`, backed by the new `--sf-color-muted` role so each theme sets its own darker tier.
- New `@sweepframe/tokens/themes.json` export with every theme's color roles.

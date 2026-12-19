# @sweepframe/tokens

Design tokens for [Sweepframe](https://sweepframe.dev): color themes, frame geometry ratios, type and motion.

- `@sweepframe/tokens/tokens.css`: CSS custom properties prefixed `--sf-`, inside the `sf.tokens` cascade layer. Relics and the standard frame are the defaults; `data-sf-theme` and `data-sf-frame` switch any subtree.
- `@sweepframe/tokens/tokens.json` and `tokens.js`: the same values for build tools.
- `@sweepframe/tokens/themes.json`: every theme's color roles.
- `@sweepframe/tokens/frame-standard.json` and `frame-narrow.json`: each frame's geometry ratios.

Most projects use `@sweepframe/css`, which includes these tokens. MIT licensed.

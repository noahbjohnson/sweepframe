# @sweepframe/tokens

Design tokens for [Sweepframe](https://sweepframe.dev): color themes, frame geometry ratios, densities, type and motion.

- `@sweepframe/tokens/tokens.css`: CSS custom properties prefixed `--sf-`, inside the `sf.tokens` cascade layer. Relics, the standard frame and the standard density are the defaults; `data-sf-theme`, `data-sf-frame` and `data-sf-density` switch any subtree.
- `@sweepframe/tokens/tokens.json` and `tokens.js`: the same values for build tools.
- `@sweepframe/tokens/themes.json`: every theme's color roles.
- `@sweepframe/tokens/frame-standard.json` and `frame-narrow.json`: each frame's geometry ratios.
- `@sweepframe/tokens/densities.json`: the compact, standard and comfortable scale factors.

Most projects use `@sweepframe/css`, which includes these tokens. MIT licensed.

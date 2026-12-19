# @sweepframe/tokens

Design tokens for [Sweepframe](https://sweepframe.dev): color roles, frame geometry ratios for each era, type and motion.

- `@sweepframe/tokens/tokens.css`: CSS custom properties prefixed `--sf-`, inside the `sf.tokens` cascade layer. The later television era is the default; `data-sf-era="early"` switches a subtree.
- `@sweepframe/tokens/tokens.json` and `tokens.js`: the same values for build tools.
- `@sweepframe/tokens/era-late.json` and `era-early.json`: each era's geometry ratios.

Most projects use `@sweepframe/css`, which includes these tokens. MIT licensed.

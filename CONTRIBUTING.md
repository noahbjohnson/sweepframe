# Contributing

- Run `make ci` before opening a pull request.
- Record changes to published packages with `pnpm changeset`.
- Every visual value comes from a token; no hardcoded colors or radii in components.
- All work is original. Do not trace screenshots or include logos, show fonts or recorded sounds.
- Components must meet WCAG 2.2 AA unless covered by a logged exception.

## Deploys

sweepframe.dev is a static-assets Worker (`wrangler.jsonc`) deployed by Cloudflare Workers Builds: production from `main`, preview versions from other branches. Build command `pnpm site`, deploy command `npx wrangler deploy`.

## Secrets

Only one is needed, later: `NPM_TOKEN` for publishing (M3).

## Screenshot tests

`make visual` runs the Playwright screenshot suite in `tests/visual`. Baselines live in `tests/visual/__screenshots__` and are only valid when made in the official Playwright container, so don't regenerate them locally. When a visual change is intended, run the `visual` workflow by hand with `update` set: it pushes fresh baselines to the `update-screenshots` branch for review, and you bring them into your branch from there.

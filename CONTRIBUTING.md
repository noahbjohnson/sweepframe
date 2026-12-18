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

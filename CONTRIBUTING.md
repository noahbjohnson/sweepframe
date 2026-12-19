# Contributing

- Run `make ci` before opening a pull request.
- Record changes to published packages with `pnpm changeset`.
- Every visual value comes from a token; no hardcoded colors or radii in components.
- All work is original. Do not trace screenshots or include logos, show fonts or recorded sounds.
- Components must meet WCAG 2.2 AA unless covered by a logged exception.

## Deploys

sweepframe.dev is a static-assets Worker (`wrangler.jsonc`) deployed by Cloudflare Workers Builds: production from `main`, preview versions from other branches. Build command `pnpm site`, deploy command `npx wrangler deploy`.

## Releases

Record changes with `pnpm changeset`. On every push to `main`, the release workflow opens or updates a "Version packages" pull request from the pending changesets. Merging that pull request publishes the new versions to npm through [trusted publishing](https://docs.npmjs.com/trusted-publishers): the workflow proves its identity with a GitHub OIDC token, npm adds provenance, and no npm token is stored anywhere.

Setup, done once:

1. In the repository's Actions settings, turn on "Allow GitHub Actions to create and approve pull requests", so the workflow can open the version pull request.
2. npm accepts a trusted publisher only for a package that already exists. From a clone, logged in with `npm login` as an owner of the `sweepframe` npm organisation, run `make npm-claim`. It publishes an empty 0.0.0 of each package.
3. On npmjs.com, open each package's Settings, add a trusted publisher for GitHub Actions with organisation or user `noahbjohnson`, repository `sweepframe`, workflow `release.yml` and no environment, and allow `npm publish`. Then set publishing access to require two-factor authentication and disallow tokens, so only the workflow can publish.

The first release from the workflow must happen within two days of adding the trusted publishers, or npm expires them.

## Screenshot tests

`make visual` runs the Playwright screenshot suite in `tests/visual`. Baselines live in `tests/visual/__screenshots__` and are only valid when made in the official Playwright container, so don't regenerate them locally. When a visual change is intended, run the `visual` workflow by hand with `update` set: it pushes fresh baselines to the `update-screenshots` branch for review, and you bring them into your branch from there.

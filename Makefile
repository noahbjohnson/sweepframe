# All build, test and release logic lives here and in package.json scripts,
# so CI on any forge is a thin wrapper around these targets.

.PHONY: install ci lint typecheck build test site dev storybook release npm-claim clean visual visual-update

install:
	pnpm install --frozen-lockfile

ci: install
	pnpm check

lint:
	pnpm lint

typecheck:
	pnpm typecheck

build:
	pnpm build

test:
	pnpm test

site: install
	pnpm site

dev: install
	pnpm dev

storybook: install
	pnpm storybook

visual: install
	pnpm visual

visual-update: install
	pnpm visual:update

release: install ## publish unpublished package versions (CI runs this)
	pnpm release

npm-claim: ## one time: create the npm packages so trusted publishing can be set up
	node tools/claim-npm-names.mjs

clean:
	rm -rf dist packages/*/dist apps/*/dist

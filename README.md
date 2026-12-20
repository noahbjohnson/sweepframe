# Sweepframe

A web UI library of CSS and web components inspired by the displays of Star Trek. Documentation lives at [sweepframe.dev](https://sweepframe.dev).

> Status: early development, published on npm as 0.x. Expect breaking changes before 1.0.

## Packages

| Package                | What it is                                          |
| ---------------------- | --------------------------------------------------- |
| `@sweepframe/tokens`   | Design tokens as CSS custom properties and JSON     |
| `@sweepframe/css`      | The pure CSS layer: pills, bars, elbows, frame grid |
| `@sweepframe/elements` | Lit web components built on the CSS layer           |

## Usage

```sh
npm install @sweepframe/css @sweepframe/elements
```

```js
import '@sweepframe/css';
import '@sweepframe/elements';
```

```html
<body class="sf-root" data-sf-theme="relics" data-sf-frame="standard">
  <sf-frame>
    <h1 slot="title">Operations</h1>
    <a slot="nav" class="sf-block sf-role-tertiary" href="#helm">Helm</a>
    <sf-panel heading="Helm">
      <sf-button-group label="Helm">
        <sf-button tone="primary">Engage</sf-button>
      </sf-button-group>
    </sf-panel>
  </sf-frame>
</body>
```

Three independent settings work on any element, and nest:

- `data-sf-theme` sets the colors: `relics` (the default), `haven`, `all-good-things`, `emissary`, `tapestry`, `qpid`, or `bynar` for high contrast.
- `data-sf-frame` sets the geometry: `standard` (the default) or `narrow`.
- `data-sf-density` sets how tightly controls and content are packed: `compact`, `standard` (the default) or `comfortable`.

For React there is `@sweepframe/react`, with typed components for every element. Vue, Svelte, Solid and Preact use the tags directly, with type declarations at `@sweepframe/elements/vue`, `/svelte`, `/solid` and `/preact`. Angular works with `CUSTOM_ELEMENTS_SCHEMA`. See the [guide](https://sweepframe.dev/guide/frameworks/). Every component runs live at [sweepframe.dev/components](https://sweepframe.dev/components/), and full layouts at [sweepframe.dev/layouts](https://sweepframe.dev/layouts/).

The typeface is Antonio, which you load yourself, for example from `@fontsource/antonio`. Every element is documented in the [Storybook workbench](https://sweepframe.dev/storybook/).

## Development

Requires Node 26+ and pnpm 10.

```sh
make install   # install dependencies
make dev       # playground with hot reload
make ci        # lint, typecheck, build, test
make site      # build sweepframe.dev into dist/site
make storybook # the component workbench
make visual    # browser tests (run in the Playwright container in CI)
```

## Homage

Sweepframe is an homage to Star Trek's Okudagrams and to the people who made them: Michael and Denise Okuda, who designed the panels and signage, and production designers Herman Zimmerman and Richard James, under whose supervision that work was done. All code, artwork and sounds in this project are original.

Sweepframe is not affiliated with or endorsed by Paramount or CBS. Star Trek is a trademark of its respective owners.

## License

MIT

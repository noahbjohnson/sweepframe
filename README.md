# Sweepframe

A web UI library of CSS and web components inspired by the displays of Star Trek. Documentation lives at [sweepframe.dev](https://sweepframe.dev).

> Status: early development (M0, foundation). Nothing is published to npm yet.

## Packages

| Package                | What it is                                          |
| ---------------------- | --------------------------------------------------- |
| `@sweepframe/tokens`   | Design tokens as CSS custom properties and JSON     |
| `@sweepframe/css`      | The pure CSS layer: pills, bars, elbows, frame grid |
| `@sweepframe/elements` | Lit web components built on the CSS layer           |

## Development

Requires Node 22+ and pnpm 10.

```sh
make install   # install dependencies
make dev       # playground with hot reload
make ci        # lint, typecheck, build, test
make site      # build sweepframe.dev into dist/site
```

## Homage

Sweepframe is an homage to Star Trek's Okudagrams and to the work of Michael and Denise Okuda. All code, artwork and sounds in this project are original.

Sweepframe is not affiliated with or endorsed by Paramount or CBS. Star Trek is a trademark of its respective owners.

## License

MIT

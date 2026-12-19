# @sweepframe/elements

Web components for [Sweepframe](https://sweepframe.dev), built with Lit: `sf-frame`, `sf-button`, `sf-button-group`, `sf-tabs`, `sf-toggle`, `sf-panel`, `sf-readout`, `sf-alert`, `sf-data-cascade`, `sf-elbow` and `sf-bar`.

```js
import '@sweepframe/css';
import '@sweepframe/elements'; // registers every element
```

To register elements yourself, import classes from `@sweepframe/elements/sf-frame.js` and friends and call `customElements.define`. Every element is keyboard accessible and tested against WCAG 2.2 AA in Chromium, Firefox and WebKit.

## Frameworks

The elements are standard custom elements and work in any framework. For typed props and events:

- **React:** use the components in [`@sweepframe/react`](https://www.npmjs.com/package/@sweepframe/react).
- **Vue:** add `"@sweepframe/elements/vue"` to `compilerOptions.types` in your tsconfig, and tell Vue the tags are custom elements with `compilerOptions.isCustomElement: (tag) => tag.startsWith('sf-')` in the Vue plugin options.
- **Svelte:** add `"@sweepframe/elements/svelte"` to `compilerOptions.types`.
- **Solid 2:** add `"@sweepframe/elements/solid"` to `compilerOptions.types`.
- **Preact:** add `"@sweepframe/elements/preact"` to `compilerOptions.types`.
- **Angular:** add `CUSTOM_ELEMENTS_SCHEMA` to the component, then bind with `[tone]` and `(sf-change)`.

The package also ships a Custom Elements Manifest (`custom-elements.json`) for editors and tools.

See the [Storybook workbench](https://sweepframe.dev/storybook/). MIT licensed.

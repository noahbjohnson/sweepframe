# @sweepframe/elements

Web components for [Sweepframe](https://sweepframe.dev), built with Lit: `sf-frame`, `sf-button`, `sf-button-group`, `sf-tabs`, `sf-toggle`, `sf-panel`, `sf-readout`, `sf-elbow` and `sf-bar`.

```js
import '@sweepframe/css';
import '@sweepframe/elements'; // registers every element
```

To register elements yourself, import classes from `@sweepframe/elements/sf-frame.js` and friends and call `customElements.define`. Every element is keyboard accessible and tested against WCAG 2.2 AA in Chromium, Firefox and WebKit. See the [Storybook workbench](https://sweepframe.dev/storybook/). MIT licensed.

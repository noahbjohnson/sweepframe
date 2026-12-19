# @sweepframe/react

React components for [Sweepframe](https://sweepframe.dev), the LCARS-inspired web UI library. Each one is a typed wrapper around a web component from `@sweepframe/elements`, generated from that package's Custom Elements Manifest.

```sh
npm install @sweepframe/react @sweepframe/css
```

```jsx
import '@sweepframe/css';
import { SfButton, SfFrame, SfTab, SfTabPanel, SfTabs, SfToggle } from '@sweepframe/react';

export function Console() {
  const [shields, setShields] = useState(false);
  return (
    <SfFrame>
      <h1 slot="title">Operations</h1>
      <SfToggle checked={shields} onChange={(event) => setShields(event.target.checked)}>
        Shields
      </SfToggle>
      <SfTabs label="Sections" onSfChange={(event) => console.log(event.detail.index)}>
        <SfTab>Systems</SfTab>
        <SfTab>Sensors</SfTab>
        <SfTabPanel>All systems nominal.</SfTabPanel>
        <SfTabPanel>Twelve sensors active.</SfTabPanel>
      </SfTabs>
      <SfButton tone="primary">Engage</SfButton>
    </SfFrame>
  );
}
```

- Props are typed from the elements, so `tone="purple"` is a type error.
- Events are handler props: `onChange` on `SfToggle`, `onSfChange` on `SfTabs`, `onToggle` on `SfPanel`.
- Importing a component registers its element. There is nothing else to set up.
- Works with React 18 and 19. On the server, props are written as attributes, so pages render in their final state before hydration. The file is marked `'use client'` for the Next.js App Router.

React 19 can also use the `<sf-*>` tags directly. The wrappers add typed props and events, and they are what makes events work in React 18.

MIT licensed. Not affiliated with or endorsed by Paramount or CBS.

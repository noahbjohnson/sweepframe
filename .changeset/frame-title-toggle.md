---
"@sweepframe/css": minor
"@sweepframe/elements": minor
"@sweepframe/react": minor
---

A collapsible frame now collapses the way a panel does: its title in the header bar is the button, at every size, and the side arm holds only the navigation. The title keeps its heading level.

If you used the collapsible frame from 0.6.0:

- `toggle-label` (`toggleLabel` in JavaScript and React) is gone. The title names the button, so give a collapsible frame a title. Without one there is no button, as on a panel, and only `collapsed` changes the state. Keep links and controls out of the title.
- The `toggle` part is still the button, which is now in the title. Check any `::part(toggle)` styles made for a block on the side arm.
- In plain CSS, `.sf-frame__toggle` is gone. Put a `<button class="sf-bar__toggle" aria-expanded="…">` inside the `.sf-bar__title`. `.sf-frame--collapsed`, `collapsed` and the `toggle` event work as before.

`.sf-bar__toggle` is new and is the same button `sf-panel` uses, so a panel made from the CSS classes can use it too. In right-to-left text the open marker on a panel now points down instead of up.

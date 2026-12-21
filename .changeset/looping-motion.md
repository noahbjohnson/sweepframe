---
"@sweepframe/css": minor
"@sweepframe/elements": minor
"@sweepframe/react": minor
---

Motion now loops. `sf-data-cascade` keeps changing (set `settle` for the old five-second stop; `continuous` is no longer needed), and an alert's `pulse` runs for as long as the alert is shown. New loops: `scan` on `sf-viewport`, `sweep` on `sf-plot`, `.sf-strip--chase` and `.sf-status--blink`. Every loop is off under reduced motion, pauses inside `data-sf-motion="paused"`, and cycles no faster than once a second. Pages that must meet WCAG 2.2.2 should offer that pause.

---

'@sweepframe/tokens': minor
'@sweepframe/css': minor
'@sweepframe/elements': minor
---

Add alerts and the data cascade.

- `sf-alert` and the `.sf-alert` primitive: red, yellow and blue alert banners. Each level has its own label and pattern, so the state never rests on color. Red and blue announce assertively, yellow politely. An optional `pulse` stops within five seconds and is off under reduced motion.
- `data-sf-alert-frame="red"` or `"blue"` recolors everything inside it in red and white or blue and white, the way the bridge consoles changed during an alert. It is opt-in.
- `sf-data-cascade` and the `.sf-cascade` primitive: decorative columns of numerals, hidden from assistive technology. They change for five seconds and then hold still, never change under reduced motion, and can run continuously with a `paused` control.

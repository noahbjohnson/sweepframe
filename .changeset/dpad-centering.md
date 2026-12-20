---
'@sweepframe/css': patch
'@sweepframe/elements': patch
'@sweepframe/react': patch
---

Center the direction pad's keys on its disc. At the default size the keys could not shrink to fit and pushed the cross about 4px down and toward the end edge. The pad is now five control heights across by default, its margin and gap scale with its size, and `--sf-dpad-size` set on the element is respected (it was being overridden).

Also keep a `fill` frame's page from growing behind it: visually hidden text inside long scrolled content could stretch the document and add a second scrollbar.

---
"@sweepframe/css": patch
"@sweepframe/elements": patch
"@sweepframe/react": patch
---

Custom properties set on an element now reach inside it. `--sf-hook-arm`, `--sf-hook-bar`, `--sf-sweep-arm`, `--sf-sweep-bar`, `--sf-elbow-arm`, `--sf-elbow-bar`, `--sf-panel-color`, `--sf-callout-run` and `--sf-callout-rise` were documented but had no effect when set on the element itself.

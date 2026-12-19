import { SfBar } from './sf-bar.js';
import { SfButton } from './sf-button.js';
import { SfElbow } from './sf-elbow.js';
import { SfFrame } from './sf-frame.js';

const elements = {
  'sf-bar': SfBar,
  'sf-button': SfButton,
  'sf-elbow': SfElbow,
  'sf-frame': SfFrame,
} as const;

/** Registers every Sweepframe element. Safe to call more than once. */
export function defineSweepframe(registry: CustomElementRegistry = customElements) {
  for (const [tag, element] of Object.entries(elements)) {
    if (!registry.get(tag)) registry.define(tag, element);
  }
}

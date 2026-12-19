import { SfButton } from './sf-button.js';
import { SfFrame } from './sf-frame.js';

/** Registers every Sweepframe element. Safe to call more than once. */
export function defineSweepframe(registry: CustomElementRegistry = customElements) {
  if (!registry.get('sf-frame')) registry.define('sf-frame', SfFrame);
  if (!registry.get('sf-button')) registry.define('sf-button', SfButton);
}

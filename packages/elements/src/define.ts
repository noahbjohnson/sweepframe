import { SfAlert } from './sf-alert.js';
import { SfBar } from './sf-bar.js';
import { SfButton } from './sf-button.js';
import { SfButtonGroup } from './sf-button-group.js';
import { SfDataCascade } from './sf-data-cascade.js';
import { SfElbow } from './sf-elbow.js';
import { SfFrame } from './sf-frame.js';
import { SfPanel } from './sf-panel.js';
import { SfReadout } from './sf-readout.js';
import { SfTab, SfTabPanel, SfTabs } from './sf-tabs.js';
import { SfToggle } from './sf-toggle.js';

const elements = {
  'sf-alert': SfAlert,
  'sf-bar': SfBar,
  'sf-button': SfButton,
  'sf-button-group': SfButtonGroup,
  'sf-data-cascade': SfDataCascade,
  'sf-elbow': SfElbow,
  'sf-frame': SfFrame,
  'sf-panel': SfPanel,
  'sf-readout': SfReadout,
  'sf-tab': SfTab,
  'sf-tab-panel': SfTabPanel,
  'sf-tabs': SfTabs,
  'sf-toggle': SfToggle,
} as const;

/** Registers every Sweepframe element. Safe to call more than once. */
export function defineSweepframe(registry: CustomElementRegistry = customElements) {
  for (const [tag, element] of Object.entries(elements)) {
    if (!registry.get(tag)) registry.define(tag, element);
  }
}

import { SfAlert } from './sf-alert.js';
import { SfBar } from './sf-bar.js';
import { SfButton } from './sf-button.js';
import { SfButtonGroup } from './sf-button-group.js';
import { SfCallout } from './sf-callout.js';
import { SfDataCascade } from './sf-data-cascade.js';
import { SfDpad } from './sf-dpad.js';
import { SfElbow } from './sf-elbow.js';
import { SfFrame } from './sf-frame.js';
import { SfHook } from './sf-hook.js';
import { SfMeter } from './sf-meter.js';
import { SfPanel } from './sf-panel.js';
import { SfPlot, SfPlotPoint } from './sf-plot.js';
import { SfQuad } from './sf-quad.js';
import { SfRadial, SfRadialKey, SfRadialRing } from './sf-radial.js';
import { SfReadout } from './sf-readout.js';
import { SfSweep } from './sf-sweep.js';
import { SfTab, SfTabPanel, SfTabs } from './sf-tabs.js';
import { SfToggle } from './sf-toggle.js';
import { SfViewport } from './sf-viewport.js';

const elements = {
  'sf-alert': SfAlert,
  'sf-bar': SfBar,
  'sf-button': SfButton,
  'sf-button-group': SfButtonGroup,
  'sf-callout': SfCallout,
  'sf-data-cascade': SfDataCascade,
  'sf-dpad': SfDpad,
  'sf-elbow': SfElbow,
  'sf-frame': SfFrame,
  'sf-hook': SfHook,
  'sf-meter': SfMeter,
  'sf-panel': SfPanel,
  'sf-plot': SfPlot,
  'sf-plot-point': SfPlotPoint,
  'sf-quad': SfQuad,
  'sf-radial': SfRadial,
  'sf-radial-key': SfRadialKey,
  'sf-radial-ring': SfRadialRing,
  'sf-readout': SfReadout,
  'sf-sweep': SfSweep,
  'sf-tab': SfTab,
  'sf-tab-panel': SfTabPanel,
  'sf-tabs': SfTabs,
  'sf-toggle': SfToggle,
  'sf-viewport': SfViewport,
} as const;

/** Registers every Sweepframe element. Safe to call more than once. */
export function defineSweepframe(registry: CustomElementRegistry = customElements) {
  for (const [tag, element] of Object.entries(elements)) {
    if (!registry.get(tag)) registry.define(tag, element);
  }
}

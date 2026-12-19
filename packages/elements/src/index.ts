import { defineSweepframe } from './define.js';

export { defineSweepframe } from './define.js';
export { version } from './generated/styles.js';
export { SfAlert } from './sf-alert.js';
export { SfBar } from './sf-bar.js';
export { SfButton } from './sf-button.js';
export { SfButtonGroup } from './sf-button-group.js';
export { SfDataCascade } from './sf-data-cascade.js';
export { SfElbow } from './sf-elbow.js';
export { SfFrame } from './sf-frame.js';
export { SfPanel } from './sf-panel.js';
export { SfReadout } from './sf-readout.js';
export { SfTab, SfTabPanel, SfTabs } from './sf-tabs.js';
export { SfToggle } from './sf-toggle.js';

// Importing the package entry registers the elements. Import the classes from
// `@sweepframe/elements/sf-frame.js` and friends to register them yourself.
defineSweepframe();

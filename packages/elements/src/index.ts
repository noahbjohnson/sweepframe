import { defineSweepframe } from './define.js';

export { defineSweepframe } from './define.js';
export { SfBar } from './sf-bar.js';
export { SfButton } from './sf-button.js';
export { SfElbow } from './sf-elbow.js';
export { SfFrame } from './sf-frame.js';
export const version = '0.0.0';

// Importing the package entry registers the elements. Import the classes from
// `@sweepframe/elements/sf-frame.js` and friends to register them yourself.
defineSweepframe();

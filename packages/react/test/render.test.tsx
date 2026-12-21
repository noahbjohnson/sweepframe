// The wrappers render on the server, pass props through as attributes and keep their
// types: this file is type-checked before it runs, so a wrong prop fails the build.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { renderToStaticMarkup } from 'react-dom/server';
import * as wrappers from '../src/index.js';
import { SfButton, SfFrame, SfReadout, SfTabs, SfToggle } from '../src/index.js';

test('every element has a wrapper', () => {
  assert.deepEqual(Object.keys(wrappers).sort(), [
    'SfAlert',
    'SfBar',
    'SfButton',
    'SfButtonGroup',
    'SfCallout',
    'SfDataCascade',
    'SfDpad',
    'SfElbow',
    'SfFrame',
    'SfHook',
    'SfMeter',
    'SfPanel',
    'SfPlot',
    'SfPlotPoint',
    'SfQuad',
    'SfRadial',
    'SfRadialKey',
    'SfRadialRing',
    'SfReadout',
    'SfSweep',
    'SfTab',
    'SfTabPanel',
    'SfTabs',
    'SfToggle',
    'SfViewport',
  ]);
});

test('renders the custom element with its attributes and children', () => {
  const html = renderToStaticMarkup(
    <SfFrame frame="narrow">
      <SfButton tone="primary" type="submit">
        Engage
      </SfButton>
    </SfFrame>,
  );
  assert.match(html, /^<sf-frame frame="narrow">/);
  assert.match(html, /<sf-button tone="primary" type="submit">Engage<\/sf-button>/);
});

test('typed props and event handlers are accepted', () => {
  const html = renderToStaticMarkup(
    <>
      <SfToggle checked name="shields" onChange={(event) => event.target}>
        Shields
      </SfToggle>
      <SfTabs label="Sections" onSfChange={(event) => event.detail} />
      <SfReadout value="47" digits={4} countUp />
    </>,
  );
  assert.match(html, /<sf-toggle checked="" name="shields">/);
  assert.match(html, /<sf-tabs label="Sections">/);
  assert.match(html, /<sf-readout value="47" digits="4" count-up="">/);
  assert.doesNotMatch(html, /onChange|onSfChange/i);
});

// @ts-expect-error tone only takes the role names
const wrong = <SfButton tone="purple" />;
void wrong;

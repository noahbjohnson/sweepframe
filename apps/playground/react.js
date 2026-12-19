// A small React app built from @sweepframe/react, used by the wrapper tests.
import '@fontsource/antonio/400.css';
import '@sweepframe/css';
import {
  SfButton,
  SfPanel,
  SfReadout,
  SfTab,
  SfTabPanel,
  SfTabs,
  SfToggle,
} from '@sweepframe/react';
import { createElement as h, useState } from 'react';
import { createRoot } from 'react-dom/client';

function App() {
  const [shields, setShields] = useState(false);
  const [tab, setTab] = useState(0);
  const [count, setCount] = useState(47);
  const [panel, setPanel] = useState('open');
  return h(
    'div',
    { style: { display: 'grid', gap: '1.5rem', padding: '1.5rem', maxInlineSize: '40rem' } },
    h(
      SfToggle,
      { checked: shields, onChange: (event) => setShields(event.target.checked) },
      'Shields',
    ),
    h('p', { id: 'shields' }, `Shields ${shields ? 'up' : 'down'}`),
    h(
      SfTabs,
      { label: 'Sections', selected: tab, onSfChange: (event) => setTab(event.detail.index) },
      h(SfTab, null, 'Systems'),
      h(SfTab, null, 'Sensors'),
      h(SfTabPanel, null, 'All systems nominal'),
      h(SfTabPanel, null, 'Twelve sensors active'),
    ),
    h('p', { id: 'tab' }, `Tab ${tab}`),
    h(SfButton, { tone: 'primary', onClick: () => setCount(count + 1) }, 'Increase'),
    h(SfButton, { tone: 'secondary', onClick: () => setTab(1) }, 'Go to sensors'),
    h(SfReadout, { value: String(count), label: 'Systems', digits: 4 }),
    h(
      SfPanel,
      {
        heading: 'Status',
        collapsible: true,
        onToggle: (event) => setPanel(event.target.collapsed ? 'closed' : 'open'),
      },
      'Panel body',
    ),
    h('p', { id: 'panel' }, `Panel ${panel}`),
  );
}

createRoot(document.getElementById('app')).render(h(App));

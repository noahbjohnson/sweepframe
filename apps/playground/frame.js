import '@fontsource/antonio/400.css';
import '@fontsource/antonio/500.css';
import '@sweepframe/css';
import './frame.css';

const form = document.getElementById('toolbar');
const single = document.getElementById('frame');
const split = document.getElementById('split');

function update() {
  const data = new FormData(form);
  const showSplit = data.get('layout') === 'split';
  single.hidden = showSplit;
  split.hidden = !showSplit;
  for (const frame of [single, split]) {
    frame.dataset.sfFrame = data.get('frame');
    frame.style.inlineSize = `${data.get('width')}px`;
  }
  form.querySelector('output').value = `${data.get('width')}px`;
}

// URL parameters set the initial state, so visual tests can load any combination directly.
const params = new URLSearchParams(location.search);
for (const name of ['frame', 'layout']) {
  const value = params.get(name);
  const input = value && form.querySelector(`input[name="${name}"][value="${value}"]`);
  if (input) input.checked = true;
}
if (params.has('width')) form.elements.width.value = params.get('width');

form.addEventListener('input', update);
update();

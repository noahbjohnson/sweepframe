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
    frame.dataset.sfEra = data.get('era');
    frame.style.inlineSize = `${data.get('width')}px`;
  }
  form.querySelector('output').value = `${data.get('width')}px`;
}

form.addEventListener('input', update);
update();

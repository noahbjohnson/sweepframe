import '@fontsource/antonio/400.css';
import '@fontsource/antonio/500.css';
import '@sweepframe/css';
import './frame.css';

const form = document.getElementById('toolbar');
const frame = document.getElementById('frame');

function update() {
  const data = new FormData(form);
  frame.dataset.sfEra = data.get('era');
  frame.style.inlineSize = `${data.get('width')}px`;
  form.querySelector('output').value = `${data.get('width')}px`;
}

form.addEventListener('input', update);
update();

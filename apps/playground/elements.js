import '@fontsource/antonio/400.css';
import '@fontsource/antonio/500.css';
import '@sweepframe/css';
import '@sweepframe/elements';
import './elements.css';

const params = new URLSearchParams(location.search);
const frame = document.getElementById('frame');
if (params.get('frame')) frame.frame = params.get('frame');
if (params.get('width')) frame.style.inlineSize = `${params.get('width')}px`;

const form = document.getElementById('form');
const result = document.getElementById('result');
form.addEventListener('submit', (event) => {
  event.preventDefault();
  result.textContent = `Submitted: ${new FormData(form).get('callsign')}`;
});
form.addEventListener('reset', () => {
  result.textContent = 'Reset';
});

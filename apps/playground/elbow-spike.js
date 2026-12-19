import '@sweepframe/css';
import './elbow-spike.css';
import narrow from '@sweepframe/tokens/frame-narrow.json';
import standard from '@sweepframe/tokens/frame-standard.json';

const W = 320;
const H = 200;

// Method 1: one element. Rounded outer corner via border-radius; the L shape and the
// concave inner fillet come from three mask layers.
function cssElbow({ bar, side, outer, inner }) {
  const el = document.createElement('div');
  el.className = 'demo-elbow-css';
  el.style.cssText = `--sf-spike-bar:${bar}px;--sf-spike-side:${side}px;--sf-spike-outer:${outer}px;--sf-spike-inner:${inner}px;width:${W}px;height:${H}px`;
  return el;
}

// Method 2: one SVG path with two arcs.
function svgElbow({ bar, side, outer, inner }) {
  const o = Math.min(outer, bar + inner, side + inner);
  const d = [
    `M0 ${H}`,
    `V${o}`,
    `A${o} ${o} 0 0 1 ${o} 0`,
    `H${W}`,
    `V${bar}`,
    `H${side + inner}`,
    `A${inner} ${inner} 0 0 0 ${side} ${bar + inner}`,
    `V${H}`,
    'Z',
  ].join(' ');
  const ns = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(ns, 'svg');
  svg.setAttribute('class', 'demo-elbow-svg');
  svg.setAttribute('width', W);
  svg.setAttribute('height', H);
  svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
  svg.setAttribute('aria-hidden', 'true');
  const path = document.createElementNS(ns, 'path');
  path.setAttribute('d', d);
  svg.append(path);
  return svg;
}

function figure(label, node, zoom) {
  const fig = document.createElement('figure');
  fig.className = 'demo-figure';
  const stage = document.createElement('div');
  stage.className = 'demo-stage';
  stage.style.zoom = zoom;
  stage.append(node);
  const cap = document.createElement('figcaption');
  cap.textContent = label;
  fig.append(stage, cap);
  return fig;
}

function overlay(params) {
  const wrap = document.createElement('div');
  wrap.className = 'demo-overlay';
  wrap.append(cssElbow(params), svgElbow(params));
  return wrap;
}

function readParams(form) {
  const f = new FormData(form);
  return {
    bar: Number(f.get('bar')),
    side: Number(f.get('side')),
    outer: Number(f.get('outer')),
    inner: Number(f.get('inner')),
    zoom: Number(f.get('zoom')),
    overlay: f.get('overlay') === 'on',
  };
}

function renderLive() {
  const form = document.getElementById('controls');
  const p = readParams(form);
  for (const input of form.querySelectorAll('input[type=range]')) {
    input.nextElementSibling.value = input.name === 'zoom' ? `${input.value}x` : `${input.value}px`;
  }
  document.getElementById('ratios').textContent =
    `inner / outer = ${(p.inner / Math.max(p.outer, 1)).toFixed(2)}, ` +
    `bar / sidebar = ${(p.bar / p.side).toFixed(2)}, outer / bar = ${(p.outer / p.bar).toFixed(2)}`;
  const live = document.getElementById('live');
  live.replaceChildren(
    ...(p.overlay
      ? [figure('Difference overlay', overlay(p), p.zoom)]
      : [figure('CSS mask', cssElbow(p), p.zoom), figure('Inline SVG', svgElbow(p), p.zoom)]),
  );
}

function renderMatrix() {
  const matrix = document.getElementById('matrix');
  const side = 144;
  for (const barRatio of [0.12, 0.2, 0.33]) {
    for (const innerRatio of [0.25, 0.5, 0.75, 1]) {
      const bar = Math.round(side * barRatio);
      const outer = bar * 2;
      const inner = Math.round(outer * innerRatio);
      const p = { bar, side, outer, inner };
      for (const zoom of [1, 1.25, 1.5]) {
        matrix.append(
          figure(`bar ${barRatio}, inner ${innerRatio}, ${zoom}x`, overlay(p), zoom / 2),
        );
      }
    }
  }
}

// Presets come straight from the frame tokens, at a 24px control height.
function applyPreset({ geometry: g }) {
  const form = document.getElementById('controls');
  const control = 24;
  const bar = control / g['bar-ratio'];
  const outer = bar * g['outer-ratio'];
  const values = {
    bar: Math.round(bar),
    side: Math.round(bar * g['sidebar-ratio']),
    outer: Math.round(outer),
    inner: Math.round(outer * g['inner-ratio']),
  };
  for (const [name, value] of Object.entries(values)) form.elements[name].value = value;
  renderLive();
}

for (const button of document.querySelectorAll('[data-frame]')) {
  button.addEventListener('click', () =>
    applyPreset(button.dataset.frame === 'narrow' ? narrow : standard),
  );
}

document.getElementById('controls').addEventListener('input', renderLive);
renderLive();
renderMatrix();

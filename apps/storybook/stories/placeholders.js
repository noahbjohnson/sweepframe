// Generated placeholder pictures for stories and examples: line drawings in the theme's
// colors, so layouts can be shown without any artwork. Every one is seeded, so it draws
// the same picture each time.
import { svg } from 'lit';

function generator(seed) {
  let state = seed >>> 0 || 1;
  return () => {
    state ^= state << 13;
    state ^= state >>> 17;
    state ^= state << 5;
    return (state >>> 0) / 4294967296;
  };
}

const frame = (label, content, viewBox = '0 0 320 180') =>
  svg`<svg viewBox=${viewBox} preserveAspectRatio="xMidYMid slice" role="img" aria-label=${label}
    style="background:var(--sf-color-surface)">${content}</svg>`;

/** A field of stars with a planet's limb in one corner. */
export function starfield(seed = 7, label = 'Placeholder: a starfield') {
  const random = generator(seed);
  const stars = Array.from({ length: 90 }, () => ({
    x: random() * 320,
    y: random() * 180,
    r: 0.4 + random() * 1.1,
  }));
  return frame(
    label,
    svg`${stars.map(
      (s) =>
        svg`<circle cx=${s.x.toFixed(1)} cy=${s.y.toFixed(1)} r=${s.r.toFixed(2)} fill="var(--sf-color-neutral)" />`,
    )}
    <circle cx="290" cy="210" r="110" fill="none" stroke="var(--sf-color-accent)" stroke-width="1.5" />
    <circle cx="290" cy="210" r="104" fill="var(--sf-color-accent)" opacity="0.18" />`,
  );
}

/** A wireframe ring, like a field or an orbit study. */
export function wireframe(label = 'Placeholder: a wireframe ring') {
  const ribs = Array.from({ length: 18 }, (_, i) => i * 10);
  return frame(
    label,
    svg`<g fill="none" stroke="var(--sf-color-neutral)" stroke-width="0.6" transform="translate(160 92)">
      ${ribs.map((angle) => svg`<ellipse rx="96" ry="26" transform="rotate(${angle})" opacity="0.75" />`)}
      <ellipse rx="96" ry="96" stroke="var(--sf-color-secondary)" stroke-width="1" />
      <ellipse rx="14" ry="14" stroke="var(--sf-color-primary)" stroke-width="1.5" />
    </g>`,
    '0 0 320 200',
  );
}

/** Nested contour lines, like a scan or a terrain map. */
export function contours(seed = 3, label = 'Placeholder: contour lines') {
  const random = generator(seed);
  const rings = Array.from({ length: 7 }, (_, ring) => {
    const radius = 18 + ring * 13;
    const points = Array.from({ length: 28 }, (_, i) => {
      const angle = (i / 28) * Math.PI * 2;
      const r = radius * (0.86 + random() * 0.28);
      return `${(160 + Math.cos(angle) * r * 1.35).toFixed(1)},${(90 + Math.sin(angle) * r * 0.72).toFixed(1)}`;
    });
    return points.join(' ');
  });
  return frame(
    label,
    svg`${rings.map(
      (points, i) =>
        svg`<polygon points=${points} fill="none" stroke=${i % 3 === 0 ? 'var(--sf-color-primary)' : 'var(--sf-color-secondary)'} stroke-width="0.9" />`,
    )}`,
  );
}

/** A plan of rectangular compartments, like a deck or a floor. */
export function plan(seed = 11, label = 'Placeholder: a compartment plan') {
  const random = generator(seed);
  const cells = [];
  for (let x = 20; x < 290; ) {
    const w = 24 + Math.floor(random() * 4) * 12;
    for (let y = 24; y < 150; ) {
      const h = 22 + Math.floor(random() * 3) * 14;
      cells.push({ x, y, w: Math.min(w, 300 - x), h: Math.min(h, 156 - y), hot: random() > 0.86 });
      y += h + 4;
    }
    x += w + 4;
  }
  return frame(
    label,
    svg`${cells.map(
      (c) =>
        svg`<rect x=${c.x} y=${c.y} width=${c.w} height=${c.h} fill=${c.hot ? 'var(--sf-color-primary)' : 'none'}
          fill-opacity="0.35" stroke=${c.hot ? 'var(--sf-color-primary)' : 'var(--sf-color-accent)'} stroke-width="1" />`,
    )}`,
  );
}

/** A trace across a ruled field, like a signal or a reading over time. */
export function trace(seed = 5, label = 'Placeholder: a signal trace') {
  const random = generator(seed);
  let y = 90;
  const points = Array.from({ length: 80 }, (_, i) => {
    y = Math.min(160, Math.max(20, y + (random() - 0.5) * 34));
    return `${i * 4.05},${y.toFixed(1)}`;
  }).join(' ');
  return frame(
    label,
    svg`<g stroke="var(--sf-color-muted)" stroke-width="0.5">
      ${Array.from({ length: 9 }, (_, i) => svg`<line x1=${i * 40} y1="0" x2=${i * 40} y2="180" />`)}
      ${Array.from({ length: 6 }, (_, i) => svg`<line x1="0" y1=${i * 36} x2="320" y2=${i * 36} />`)}
    </g>
    <polyline points=${points} fill="none" stroke="var(--sf-color-primary)" stroke-width="1.5" />`,
  );
}

/** A plain head-and-shoulders outline to stand in for a portrait. Not a real person. */
export function portrait(label = 'Placeholder: a portrait outline') {
  return frame(
    label,
    svg`<rect width="120" height="150" fill="var(--sf-color-surface)" />
    <g fill="none" stroke="var(--sf-color-secondary)" stroke-width="2">
      <circle cx="60" cy="56" r="26" />
      <path d="M12 150 C12 108 38 96 60 96 C82 96 108 108 108 150" />
    </g>`,
    '0 0 120 150',
  );
}

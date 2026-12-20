// Generated placeholder pictures for the demos: line drawings in the theme's colors, so
// layouts can be shown without any artwork. Each is seeded, so it draws the same every time.

function generator(seed: number) {
  let state = seed >>> 0 || 1;
  return () => {
    state ^= state << 13;
    state ^= state >>> 17;
    state ^= state << 5;
    return (state >>> 0) / 4294967296;
  };
}

const frame = (label: string, content: string, viewBox = '0 0 320 180') =>
  `<svg viewBox="${viewBox}" preserveAspectRatio="xMidYMid slice" role="img" aria-label="${label}" style="background:var(--sf-color-surface)">${content}</svg>`;

export function starfield(seed = 7, label = 'Placeholder: a starfield') {
  const random = generator(seed);
  const stars = Array.from({ length: 90 }, () => {
    const [x, y, r] = [random() * 320, random() * 180, 0.4 + random() * 1.1];
    return `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r.toFixed(2)}" fill="var(--sf-color-neutral)"/>`;
  }).join('');
  return frame(
    label,
    `${stars}<circle cx="290" cy="210" r="110" fill="none" stroke="var(--sf-color-accent)" stroke-width="1.5"/><circle cx="290" cy="210" r="104" fill="var(--sf-color-accent)" opacity="0.18"/>`,
  );
}

export function wireframe(label = 'Placeholder: a wireframe ring') {
  const ribs = Array.from(
    { length: 18 },
    (_, i) => `<ellipse rx="96" ry="26" transform="rotate(${i * 10})" opacity="0.75"/>`,
  ).join('');
  return frame(
    label,
    `<g fill="none" stroke="var(--sf-color-neutral)" stroke-width="0.6" transform="translate(160 92)">${ribs}<ellipse rx="96" ry="96" stroke="var(--sf-color-secondary)" stroke-width="1"/><ellipse rx="14" ry="14" stroke="var(--sf-color-primary)" stroke-width="1.5"/></g>`,
    '0 0 320 200',
  );
}

export function contours(seed = 3, label = 'Placeholder: contour lines') {
  const random = generator(seed);
  const rings = Array.from({ length: 7 }, (_, ring) => {
    const radius = 18 + ring * 13;
    const points = Array.from({ length: 28 }, (_, i) => {
      const angle = (i / 28) * Math.PI * 2;
      const r = radius * (0.86 + random() * 0.28);
      return `${(160 + Math.cos(angle) * r * 1.35).toFixed(1)},${(90 + Math.sin(angle) * r * 0.72).toFixed(1)}`;
    }).join(' ');
    const color = ring % 3 === 0 ? 'var(--sf-color-primary)' : 'var(--sf-color-secondary)';
    return `<polygon points="${points}" fill="none" stroke="${color}" stroke-width="0.9"/>`;
  }).join('');
  return frame(label, rings);
}

export function plan(seed = 11, label = 'Placeholder: a compartment plan') {
  const random = generator(seed);
  let cells = '';
  for (let x = 20; x < 290; ) {
    const w = 24 + Math.floor(random() * 4) * 12;
    for (let y = 24; y < 150; ) {
      const h = 22 + Math.floor(random() * 3) * 14;
      const hot = random() > 0.86;
      const color = hot ? 'var(--sf-color-primary)' : 'var(--sf-color-accent)';
      cells += `<rect x="${x}" y="${y}" width="${Math.min(w, 300 - x)}" height="${Math.min(h, 156 - y)}" fill="${hot ? color : 'none'}" fill-opacity="0.35" stroke="${color}" stroke-width="1"/>`;
      y += h + 4;
    }
    x += w + 4;
  }
  return frame(label, cells);
}

export function trace(seed = 5, label = 'Placeholder: a signal trace') {
  const random = generator(seed);
  let y = 90;
  const points = Array.from({ length: 80 }, (_, i) => {
    y = Math.min(160, Math.max(20, y + (random() - 0.5) * 34));
    return `${(i * 4.05).toFixed(1)},${y.toFixed(1)}`;
  }).join(' ');
  const rules =
    Array.from(
      { length: 9 },
      (_, i) => `<line x1="${i * 40}" y1="0" x2="${i * 40}" y2="180"/>`,
    ).join('') +
    Array.from(
      { length: 6 },
      (_, i) => `<line x1="0" y1="${i * 36}" x2="320" y2="${i * 36}"/>`,
    ).join('');
  return frame(
    label,
    `<g stroke="var(--sf-color-muted)" stroke-width="0.5">${rules}</g><polyline points="${points}" fill="none" stroke="var(--sf-color-primary)" stroke-width="1.5"/>`,
  );
}

export function portrait(label = 'Placeholder: a portrait outline') {
  return frame(
    label,
    `<g fill="none" stroke="var(--sf-color-secondary)" stroke-width="2"><circle cx="60" cy="56" r="26"/><path d="M12 150 C12 108 38 96 60 96 C82 96 108 108 108 150"/></g>`,
    '0 0 120 150',
  );
}

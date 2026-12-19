import { readdir, readFile, writeFile } from 'node:fs/promises';
import StyleDictionary from 'style-dictionary';
import { formattedVariables } from 'style-dictionary/utils';

StyleDictionary.registerFormat({
  name: 'sweepframe/css-block',
  format: ({ dictionary, options }) => {
    const vars = formattedVariables({
      format: 'css',
      dictionary,
      outputReferences: options.outputReferences,
      usesDtcg: true,
      formatting: { indentation: '    ' },
    });
    return `  ${options.selector} {\n${vars}\n  }\n`;
  },
});

// Base tokens: palette, color roles, spacing, type, motion, shape.
const base = new StyleDictionary({
  source: ['src/*.json'],
  usesDtcg: true,
  platforms: {
    css: {
      transformGroup: 'css',
      prefix: 'sf',
      buildPath: 'dist/',
      files: [
        {
          destination: 'parts/base.css',
          format: 'sweepframe/css-block',
          options: { outputReferences: true, selector: ':root' },
        },
      ],
    },
    js: {
      transformGroup: 'js',
      buildPath: 'dist/',
      files: [
        { destination: 'tokens.js', format: 'javascript/es6' },
        { destination: 'tokens.json', format: 'json/nested' },
      ],
    },
  },
});
await base.cleanAllPlatforms();
await base.buildAllPlatforms();

// Frame tokens: geometry ratios. The standard frame (later television art) is the default.
const frames = {
  standard: ':root,\n  [data-sf-frame="standard"]',
  narrow: '[data-sf-frame="narrow"]',
};
for (const [frame, selector] of Object.entries(frames)) {
  const sd = new StyleDictionary({
    source: [`src/frame/${frame}.json`],
    usesDtcg: true,
    platforms: {
      css: {
        transformGroup: 'css',
        prefix: 'sf',
        buildPath: 'dist/',
        files: [
          {
            destination: `parts/frame-${frame}.css`,
            format: 'sweepframe/css-block',
            options: { selector },
          },
        ],
      },
      json: {
        transformGroup: 'js',
        buildPath: 'dist/',
        files: [{ destination: `frame-${frame}.json`, format: 'json/nested' }],
      },
    },
  });
  await sd.buildAllPlatforms();
}

// Densities: scale factors for controls and content, plus the space and type scales
// multiplied out, so a nested density resets them. Standard is the default on :root.
const densitySource = JSON.parse(
  await readFile(new URL('./src/density/densities.json', import.meta.url), 'utf8'),
);
const baseTokens = JSON.parse(
  await readFile(new URL('./dist/tokens.json', import.meta.url), 'utf8'),
);
const scaled = (value, factor) => `${Number((Number.parseFloat(value) * factor).toFixed(4))}rem`;
const densities = {};
for (const [density, d] of Object.entries(densitySource)) {
  if (density.startsWith('$')) continue;
  const vars = {
    'density-control': d.control,
    'density-gap': d.gap,
    'density-inline': d.inline,
    ...Object.fromEntries(
      Object.entries(baseTokens.space).map(([k, v]) => [`space-${k}`, scaled(v, d.space)]),
    ),
    ...Object.fromEntries(
      Object.entries(baseTokens.font.size).map(([k, v]) => [`font-size-${k}`, scaled(v, d.type)]),
    ),
  };
  const selector =
    density === 'standard'
      ? ':root,\n  [data-sf-density="standard"]'
      : `[data-sf-density="${density}"]`;
  const body = Object.entries(vars)
    .map(([k, v]) => `    --sf-${k}: ${v};`)
    .join('\n');
  await writeFile(
    new URL(`./dist/parts/density-${density}.css`, import.meta.url),
    `  ${selector} {\n${body}\n  }\n`,
  );
  densities[density] = { ...d, vars };
}
await writeFile(
  new URL('./dist/densities.json', import.meta.url),
  `${JSON.stringify(densities, null, 2)}\n`,
);

// Themes: color roles only. Relics is the default on :root; every theme, Relics
// included, can also be set on any element with data-sf-theme.
const themeFiles = (await readdir(new URL('./src/theme/', import.meta.url)))
  .filter((file) => file.endsWith('.json'))
  .map((file) => file.replace(/\.json$/, ''))
  .sort();
const themeSources = {
  relics: { source: ['src/palette.json', 'src/color.json'], refs: true },
  ...Object.fromEntries(
    themeFiles.map((t) => [t, { source: [`src/theme/${t}.json`], refs: false }]),
  ),
  // Alert frame schemes (C9): opt-in whole-frame recolor, built like themes so the same
  // contrast checks apply. They come last so they win over a theme on the same element.
  'alert-red': {
    source: ['src/alert/red.json'],
    refs: false,
    selector: '[data-sf-alert-frame="red"]',
  },
  'alert-blue': {
    source: ['src/alert/blue.json'],
    refs: false,
    selector: '[data-sf-alert-frame="blue"]',
  },
};
const themes = {};
for (const [theme, { source, refs, selector }] of Object.entries(themeSources)) {
  const sd = new StyleDictionary({
    source,
    usesDtcg: true,
    platforms: {
      css: {
        transformGroup: 'css',
        prefix: 'sf',
        buildPath: 'dist/',
        files: [
          {
            destination: `parts/theme-${theme}.css`,
            format: 'sweepframe/css-block',
            filter: (token) => token.path[0] === 'color',
            options: { selector: selector ?? `[data-sf-theme="${theme}"]`, outputReferences: refs },
          },
        ],
      },
      json: {
        transformGroup: 'js',
        buildPath: 'dist/',
        files: [
          {
            destination: `parts/theme-${theme}.json`,
            format: 'json/nested',
            filter: (token) => token.path[0] === 'color',
          },
        ],
      },
    },
  });
  await sd.buildAllPlatforms();
  themes[theme] = JSON.parse(
    await readFile(new URL(`./dist/parts/theme-${theme}.json`, import.meta.url), 'utf8'),
  ).color;
}
await writeFile(
  new URL('./dist/themes.json', import.meta.url),
  `${JSON.stringify(themes, null, 2)}\n`,
);

const parts = await Promise.all(
  [
    'base',
    'frame-standard',
    'frame-narrow',
    ...Object.keys(densities).map((d) => `density-${d}`),
    ...Object.keys(themes).map((t) => `theme-${t}`),
  ].map((p) => readFile(new URL(`./dist/parts/${p}.css`, import.meta.url), 'utf8')),
);
await writeFile(
  new URL('./dist/tokens.css', import.meta.url),
  `/* Generated by Style Dictionary. Do not edit. */\n@layer sf.tokens {\n${parts.join('\n')}}\n`,
);
console.log(`tokens: wrote dist/tokens.css with themes ${Object.keys(themes).join(', ')}`);

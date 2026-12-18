import StyleDictionary from 'style-dictionary';
import { formattedVariables } from 'style-dictionary/utils';

StyleDictionary.registerFormat({
  name: 'sweepframe/css-layer',
  format: ({ dictionary, options }) => {
    const vars = formattedVariables({
      format: 'css',
      dictionary,
      outputReferences: options.outputReferences,
      usesDtcg: true,
      formatting: { indentation: '    ' },
    });
    return `@layer sf.tokens {\n  :root {\n${vars}\n  }\n}\n`;
  },
});

const sd = new StyleDictionary({
  source: ['src/**/*.json'],
  usesDtcg: true,
  log: { verbosity: 'default' },
  platforms: {
    css: {
      transformGroup: 'css',
      prefix: 'sf',
      buildPath: 'dist/',
      files: [
        {
          destination: 'tokens.css',
          format: 'sweepframe/css-layer',
          options: { outputReferences: true },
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

await sd.cleanAllPlatforms();
await sd.buildAllPlatforms();

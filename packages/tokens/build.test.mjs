import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { test } from 'node:test';

test('every color token has an on-color partner or is one', async () => {
  const { color } = JSON.parse(
    await readFile(new URL('./src/tokens.json', import.meta.url), 'utf8'),
  );
  for (const name of Object.keys(color)) {
    if (name.startsWith('on-')) continue;
    assert.ok(`on-${name}` in color, `missing on-${name}`);
  }
});

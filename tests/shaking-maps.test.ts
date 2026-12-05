import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { test } from 'node:test';

// GEN-267: the event page draws a shaking map, and the Events list has a Max intensity column.
const ROOT = join(import.meta.dirname, '..');
const DOCS = join(ROOT, 'src/content/docs');
const read = (path: string) => readFileSync(join(DOCS, path), 'utf8');
const PREFIX = { en: '', fr: 'fr/', es: 'es/' } as const;

test('the Shaking maps page is in the sidebar, with its screenshot', () => {
  assert.match(readFileSync(join(ROOT, 'astro.config.mjs'), 'utf8'), /'events\/shaking-maps'/);
  assert.ok(existsSync(join(ROOT, 'public/img/screenshots/cloud/shaking-map.png')));
});

for (const [lang, p] of Object.entries(PREFIX)) {
  test(`${lang}: shaking maps are documented and linked`, () => {
    const page = read(`${p}events/shaking-maps.md`);
    assert.match(page, /\/img\/screenshots\/cloud\/shaking-map\.png/);
    assert.match(page, /ShakeMap/, 'names the USGS method it follows');
    assert.match(page, /\*\*Max intensity\*\*/);
    const link = `/${p}events/shaking-maps`;
    assert.ok(read(`${p}events/event-details.md`).includes(link), 'event details link to it');
    assert.ok(read(`${p}events/index.md`).includes(link), 'the overview lists it');
    assert.match(read(`${p}events/event-catalog.md`), /\*\*Max intensity\*\*/, 'the Events list column');
  });
}

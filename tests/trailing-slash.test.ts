import assert from 'node:assert/strict';
import { existsSync, mkdirSync, mkdtempSync, readFileSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { test } from 'node:test';
import { writeSlashRedirects } from '../scripts/trailing-slash-redirects.mjs';

// Pages are built as events/shaking-maps.html, so GitHub Pages answered
// /events/shaking-maps/ (as linked from a newsletter) with a 404.
function fakeDist() {
  const dist = mkdtempSync(join(tmpdir(), 'dist-'));
  mkdirSync(join(dist, 'events'));
  mkdirSync(join(dist, 'fr'));
  writeFileSync(join(dist, 'index.html'), 'home');
  writeFileSync(join(dist, '404.html'), 'not found');
  writeFileSync(join(dist, 'events.html'), 'events');
  writeFileSync(join(dist, 'events/shaking-maps.html'), 'page');
  writeFileSync(join(dist, 'events/shaking-maps.md'), 'markdown');
  writeFileSync(join(dist, 'fr/index.html'), 'accueil');
  return dist;
}

test('each page gets a page/index.html that redirects to the page', () => {
  const dist = fakeDist();
  writeSlashRedirects(dist, 'https://docs.grillo.io');
  const stub = readFileSync(join(dist, 'events/shaking-maps/index.html'), 'utf8');
  assert.match(stub, /http-equiv="refresh" content="0;url=\/events\/shaking-maps"/);
  assert.match(stub, /rel="canonical" href="https:\/\/docs\.grillo\.io\/events\/shaking-maps"/);
  assert.match(stub, /location\.replace\('\/events\/shaking-maps' \+ location\.search \+ location\.hash\)/);
  assert.match(readFileSync(join(dist, 'events/index.html'), 'utf8'), /url=\/events"/);
});

test('existing files, the home page and 404 are left alone', () => {
  const dist = fakeDist();
  writeSlashRedirects(dist, 'https://docs.grillo.io');
  assert.equal(readFileSync(join(dist, 'fr/index.html'), 'utf8'), 'accueil');
  assert.equal(readFileSync(join(dist, 'events/shaking-maps.html'), 'utf8'), 'page');
  assert.ok(!existsSync(join(dist, '404/index.html')));
  assert.ok(!existsSync(join(dist, 'events/shaking-maps.md/index.html')));
});

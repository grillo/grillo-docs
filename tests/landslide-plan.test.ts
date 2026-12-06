import assert from 'node:assert/strict';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { test } from 'node:test';

// Grillo Slide moved into Grillo Cloud as the Landslide plan: its pages live under dashboard/landslide,
// and nothing points to the old slide.grillo.io dashboard or the retired slide-cloud pages.
const ROOT = join(import.meta.dirname, '..');
const DOCS = join(ROOT, 'src/content/docs');
const CONFIG = readFileSync(join(ROOT, 'astro.config.mjs'), 'utf8');
const PREFIX = { en: '', fr: 'fr/', es: 'es/' } as const;
const PAGES = ['index', 'live', 'sensors', 'movement', 'alerts', 'raw-data'];
const SCREENSHOTS = ['live', 'sensors', 'rover', 'base', 'movement', 'alerts', 'raw'];
const OLD = ['', '/sites-and-devices', '/exports', '/firmware-and-api'];

const read = (path: string) => readFileSync(join(DOCS, path), 'utf8');
const allPages = readdirSync(DOCS, { recursive: true, encoding: 'utf8' }).filter((p) => /\.mdx?$/.test(p));

test('the Landslide plan pages are in the sidebar and the old section is gone', () => {
  for (const page of PAGES) {
    const slug = page === 'index' ? 'dashboard/landslide' : `dashboard/landslide/${page}`;
    assert.ok(CONFIG.includes(`'${slug}'`), `sidebar lists ${slug}`);
  }
  assert.doesNotMatch(CONFIG, /'slide-cloud/);
  assert.ok(!existsSync(join(DOCS, 'slide-cloud')));
});

test('the old slide-cloud URLs redirect to the new pages, in every locale', () => {
  for (const p of Object.values(PREFIX)) {
    for (const old of OLD) assert.ok(CONFIG.includes(`'/${p}slide-cloud${old}'`), `redirect from /${p}slide-cloud${old}`);
  }
});

test('the Landslide screenshots exist and the old Slide ones are gone', () => {
  for (const name of SCREENSHOTS) assert.ok(existsSync(join(ROOT, `public/img/screenshots/cloud/landslide-${name}.png`)), name);
  const old = readdirSync(join(ROOT, 'public/img/screenshots')).filter((f) => f.startsWith('slide-'));
  assert.deepEqual(old, []);
});

test('no page points to slide.grillo.io or the retired slide-cloud pages', () => {
  const problems = allPages.filter((p) => /slide\.grillo\.io|\/slide-cloud|screenshots\/slide-/.test(read(p)));
  assert.deepEqual(problems, []);
});

for (const [lang, p] of Object.entries(PREFIX)) {
  test(`${lang}: the Landslide plan is documented`, () => {
    for (const page of PAGES) assert.ok(existsSync(join(DOCS, `${p}dashboard/landslide/${page}.md`)), `${p}dashboard/landslide/${page}.md`);
    const shots = PAGES.map((page) => read(`${p}dashboard/landslide/${page}.md`)).join('\n');
    for (const name of SCREENSHOTS) {
      assert.match(shots, new RegExp(`/img/screenshots/cloud/landslide-${name}\\.png\\)`), `uses landslide-${name}.png`);
    }
    const overview = read(`${p}dashboard/landslide/index.md`);
    assert.match(overview, /cloud\.grillo\.io/);
    for (const tab of ['Live', 'Sensors', 'Movement', 'Alerts', 'Raw data']) assert.ok(overview.includes(`**${tab}**`), tab);

    const plans = read(`${p}dashboard/plans.md`);
    assert.match(plans, /\| \*\*Landslide\*\* \|/, 'plans table has a Landslide row');
    assert.match(plans, /^## Landslide$/m, 'plans page has a Landslide section');
    assert.ok(plans.includes(`/${p}dashboard/landslide`), 'plans page links to the Landslide pages');
    assert.match(read(`${p}dashboard/index.md`), /\*\*Landslide\*\*/, 'Grillo Cloud overview lists the Landslide tabs');
  });
}

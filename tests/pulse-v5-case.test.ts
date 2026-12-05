import assert from 'node:assert/strict';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { test } from 'node:test';

// Grillo Pulse ships in the v5 case: a plastic shell screwed to a steel base plate, the geophone plugged in at the
// factory, an internal cellular antenna, and a status light pipe on the connector end.
const DOCS = join(import.meta.dirname, '../src/content/docs');
const LOCALES = ['', 'es/', 'fr/'];
const PULSE = (l: string) => join(DOCS, l, 'hardware/grillo-pulse');
const read = (p: string) => readFileSync(p, 'utf8');
const pulsePages = (l: string) => readdirSync(PULSE(l)).map((f) => join(PULSE(l), f));
const supportPages = (l: string) => ['support/faq.md', 'support/contact.md'].map((f) => join(DOCS, l, f));

const OLD_CASE: [string, RegExp][] = [
  ['aluminium enclosure', /alumin/i],
  ['cellular antenna on an SMA socket', /SMA[^.\n|]*(cellular|celular|cellulaire)|(cellular|celular|cellulaire)[^.\n|]*SMA/i],
  ['a cellular antenna accessory', /^\|\s*(Cellular antenna|Antena celular|Antenne cellulaire)\s*\|/im],
  ['plugging in the geophone', /plug-in-the-geophone|JST|ships unplugged|se envía desconectado|livré débranché/i],
  ['an enclosure lid', /\blid\b|\btapa\b|couvercle/i],
  ['status lights hidden inside', /inside the enclosure only|cannot be seen from outside|Not with the enclosure closed/i],
  ['reference marks', /reference mark|marcas de referencia|repères de référence/i],
];

for (const l of LOCALES) {
  test(`${l || 'en/'} Pulse docs describe the v5 case, not the old one`, () => {
    for (const file of [...pulsePages(l), ...supportPages(l)]) {
      const text = read(file);
      // The FAQ and contact pages also cover Grillo Slide, whose base has a lid; check only Pulse wording there.
      const checks = file.includes('/support/') ? OLD_CASE.filter(([what]) => what !== 'an enclosure lid') : OLD_CASE;
      for (const [what, re] of checks) {
        const m = text.match(re);
        assert.equal(m, null, `${file} still mentions ${what}: "${m?.[0]}"`);
      }
    }
  });

  test(`${l || 'en/'} Pulse docs show the v5 drawings and the north mark`, () => {
    assert.match(read(join(PULSE(l), 'whats-in-the-box.md')), /\/img\/products\/grillo-pulse-connectors\.webp/);
    const install = read(join(PULSE(l), 'physical-installation.md'));
    assert.match(install, /\/img\/products\/grillo-pulse-top\.webp/);
    assert.match(install, /M5/);
    assert.match(read(join(DOCS, l, 'getting-started/choosing-your-sensor.md')), /\/img\/products\/grillo-pulse\.webp/);
  });
}

test('the Pulse images exist', () => {
  for (const f of ['grillo-pulse.webp', 'grillo-pulse-top.webp', 'grillo-pulse-connectors.webp']) {
    assert.ok(existsSync(join(import.meta.dirname, '../public/img/products', f)), f);
  }
});

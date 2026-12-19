import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { test } from 'node:test';

const ROOT = join(import.meta.dirname, '..');
const XML = readFileSync(join(ROOT, 'public/downloads/grillo-pulse-v5-ehz-response.xml'), 'utf8');
const PAGES = ['', 'fr/', 'es/'].map((locale) =>
  readFileSync(join(ROOT, `src/content/docs/${locale}hardware/grillo-pulse/instrument-response.md`), 'utf8'),
);

test('StationXML is the Pulse EHZ channel at 100 sps, 7.45e10 counts per m/s at 5 Hz', () => {
  assert.match(XML, /<Channel code="EHZ"/);
  assert.match(XML, /<SampleRate>100(\.0+)?<\/SampleRate>/);
  const sensitivity = XML.match(/<InstrumentSensitivity>\s*<Value>([^<]+)<\/Value>\s*<Frequency>([^<]+)</);
  assert.ok(sensitivity);
  assert.equal(Number(sensitivity[2]), 5);
  assert.ok(Math.abs(Number(sensitivity[1]) / 7.45e10 - 1) < 0.001);
});

test('StationXML gives no design details', () => {
  assert.doesNotMatch(XML, /AIN\d|direct|frontend|resistor|\bohms?\b|Ω/i);
});

test('every locale links the StationXML and gives the datasheet flat-band figure', () => {
  for (const page of PAGES) {
    assert.match(page, /\(\/downloads\/grillo-pulse-v5-ehz-response\.xml\)/);
    assert.match(page, /9[.,]6 × 10¹⁰/);
    assert.doesNotMatch(page, /Preliminary|Préliminaire|Preliminar|Ω|series resistor|résistance série|resistencia en serie/i);
  }
});

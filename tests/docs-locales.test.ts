import assert from 'node:assert/strict';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { test } from 'node:test';

const DOCS = join(import.meta.dirname, '../src/content/docs');
const LOCALES = ['fr', 'es'];

const pages = (dir: string) =>
  readdirSync(dir, { recursive: true, encoding: 'utf8' })
    .filter((path) => /\.mdx?$/.test(path))
    .map((path) => path.replaceAll('\\', '/'));

const english = pages(DOCS).filter((path) => !LOCALES.some((locale) => path.startsWith(`${locale}/`)));

function parse(path: string) {
  const [, frontmatter = '', body = ''] = readFileSync(path, 'utf8').match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/) ?? [];
  const title = frontmatter.match(/^title:\s*(.+)$/m)?.[1].trim().replace(/^(['"])(.*)\1$/, '$2');
  return { title, body: body.trim() };
}

test('English pages exist', () => {
  assert.ok(english.includes('index.mdx'));
  assert.ok(english.length > 1);
});

for (const locale of LOCALES) {
  test(`every English page has a translated ${locale}/ peer at the same path`, () => {
    const problems: string[] = [];
    for (const path of english) {
      const peer = join(DOCS, locale, path);
      if (!existsSync(peer)) {
        problems.push(`missing ${locale}/${path}`);
        continue;
      }
      const source = parse(join(DOCS, path));
      const localized = parse(peer);
      if (!localized.title) problems.push(`no title in ${locale}/${path}`);
      if (!localized.body || localized.body === source.body) problems.push(`untranslated body in ${locale}/${path}`);
    }
    assert.deepEqual(problems, []);
  });

  test(`every ${locale}/ page has an English source`, () => {
    const dir = join(DOCS, locale);
    const orphans = existsSync(dir) ? pages(dir).filter((path) => !english.includes(path)) : [];
    assert.deepEqual(orphans, []);
  });
}

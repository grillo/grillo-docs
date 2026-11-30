import type {APIRoute} from 'astro';
import {docsInLocale, type MarkdownLocale} from '../../markdown';
import {pageMarkdown} from '../[...slug].md';
export {getStaticPaths} from './llms.txt';

export const GET: APIRoute<{locale: MarkdownLocale}> = async ({site, props: {locale}}) => {
  const docs = await docsInLocale(locale);
  const pages = docs.map((d) => `<!-- ${site!.origin}/${d.id === 'index' ? '' : d.id} -->\n\n${pageMarkdown(d).trim()}`);
  return new Response(pages.join('\n\n---\n\n') + '\n');
};

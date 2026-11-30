import type {APIRoute, GetStaticPaths} from 'astro';
import {docsInLocale, markdownLocales, markdownPath, pageDescription, type MarkdownLocale} from '../../markdown';

export const getStaticPaths = (() => markdownLocales.map((locale) => ({
  params: {locale: locale === 'en' ? undefined : locale},
  props: {locale},
}))) satisfies GetStaticPaths;

const copy = {
  en: {
    description: 'Earthquake and landslide monitoring made simple',
    markdown: 'Every page is available as plain Markdown by appending .md to its URL. Full text of all pages:',
    heading: 'Docs',
  },
  fr: {
    description: 'Surveillance des séismes et des glissements de terrain',
    markdown: 'Pour obtenir une page au format Markdown, ajoutez .md à son URL. Texte intégral de la documentation :',
    heading: 'Documentation',
  },
  es: {
    description: 'Monitoreo de sismos y deslizamientos de tierra',
    markdown: 'Para obtener una página en formato Markdown, añada .md a su URL. Texto completo de la documentación:',
    heading: 'Documentación',
  },
};

export const GET: APIRoute<{locale: MarkdownLocale}> = async ({site, props: {locale}}) => {
  const base = site!.origin;
  const prefix = locale === 'en' ? '' : `/${locale}`;
  const {description, markdown, heading} = copy[locale];
  const docs = await docsInLocale(locale);
  const index = docs.map((d) => {
    const description = pageDescription(d);
    return `- [${d.data.title}](${base}${markdownPath(d.id)})${description ? `: ${description}` : ''}`;
  });
  return new Response(
    `# Grillo Docs\n\n> ${description}\n\n${markdown} ${base}${prefix}/llms-full.txt\n\n## ${heading}\n\n${index.join('\n')}\n`,
  );
};

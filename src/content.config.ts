import {defineCollection} from 'astro:content';
import {docsLoader, i18nLoader} from '@astrojs/starlight/loaders';
import {docsSchema, i18nSchema} from '@astrojs/starlight/schema';
import {z} from 'astro/zod';

export const collections = {
  docs: defineCollection({loader: docsLoader(), schema: docsSchema()}),
  i18n: defineCollection({
    loader: i18nLoader(),
    schema: i18nSchema({
      extend: z.object({
        'grillo.search.label': z.string(),
        'grillo.search.clear': z.string(),
        'grillo.search.results': z.string(),
        'grillo.search.pending': z.string(),
        'grillo.search.noResults': z.string(),
        'grillo.theme.toggle': z.string(),
        'grillo.markdown.copy': z.string(),
        'grillo.markdown.download': z.string(),
        'grillo.markdown.copied': z.string(),
      }),
    }),
  }),
};

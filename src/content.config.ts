// Tells Astro what each book, letter and page file should contain.
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const books = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/books' }),
  schema: ({ image }) => z.object({
    title: z.string(),
    label: z.string(),
    order: z.number(),
    cover: image(),
    blurb: z.string(),
  }),
});
const letters = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/letters' }),
  schema: z.object({ title: z.string(), date: z.coerce.date() }),
});
const pages = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/pages' }),
  schema: z.any(),
});
export const collections = { books, letters, pages };

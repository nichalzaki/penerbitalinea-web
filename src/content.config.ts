import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Artikel blog. Tulis artikel baru sebagai file .md di src/content/blog/.
// "format: html" hanya dipakai artikel hasil migrasi dari WordPress.
const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    slug: z.string(),
    date: z.coerce.date(),
    categories: z.array(z.string()).default([]),
    tags: z.array(z.string()).default([]),
    author: z.string().default('lini'),
    image: z.string().optional(),
    excerpt: z.string().optional(),
    draft: z.boolean().default(false),
    format: z.enum(['md', 'html']).default('md'),
  }),
});

// Halaman statis (Tentang Kami, Kontak, dll). beranda.md = halaman depan.
const pages = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/pages' }),
  schema: z.object({
    title: z.string(),
    slug: z.string(),
    date: z.coerce.date().optional(),
    template: z.enum(['no-sidebar', 'hero']).default('no-sidebar'),
    format: z.enum(['md', 'html']).default('md'),
  }),
});

export const collections = { blog, pages };

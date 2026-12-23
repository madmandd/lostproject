import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const articles = defineCollection({
  loader: glob({
    base: './src/content/articles',
    pattern: '**/*.md',
  }),
  schema: z.object({
    title: z.string(),
    slug: z.string(),
    description: z.string(),
    category: z.enum(['tires', 'autocare', 'maintenance', 'projects']),
    topicGroup: z.string().default('general'),
    status: z.enum(['draft', 'published']).default('draft'),
    pubDate: z.coerce.date(),
    updatedAt: z.coerce.date().optional(),
    coverImage: z.string(),
    coverAlt: z.string(),
    author: z.string().default('LostProject Editorial'),
    readingTime: z.string().default('3–4 phút đọc'),
    tags: z.array(z.string()).default([]),
    featured: z.boolean().default(false),
    facebookCopy: z.string().optional(),
    sources: z.array(z.object({
      title: z.string(),
      url: z.string().url(),
      supports: z.string(),
    })).default([]),
  }),
});

export const collections = { articles };

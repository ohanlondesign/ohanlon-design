import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const linkSchema = z.object({
  label: z.string(),
  url: z.string().url(),
});

const imageSchema = z.object({
  src: z.string(),
  alt: z.string(),
  caption: z.string().optional(),
  /* column = artifact, shown in a consistent 4:3 frame alongside others
     wide   = one per row, full column width, native proportions
     full   = breaks the column edge to edge. The signature move — use sparingly */
  width: z.enum(['column', 'wide', 'full']).default('column'),
});

const videoSchema = z.object({
  id: z.string(),
  title: z.string(),
});

const sectionSchema = z.object({
  title: z.string(),
  roles: z.array(z.string()).default([]),
  note: z.string().optional(),
  link: linkSchema.optional(),
  images: z.array(imageSchema).default([]),
  videos: z.array(videoSchema).default([]),
});

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    client: z.string(),
    year: z.string(),
    order: z.number(),
    disciplines: z.array(z.string()),
    role: z.string().optional(),
    summary: z.string(),
    cover: z.string().optional(),
    coverAlt: z.string().default(''),
    link: linkSchema.optional(),
    sections: z.array(sectionSchema).default([]),
    draft: z.boolean().default(false),
  }),
});

export const collections = { projects };

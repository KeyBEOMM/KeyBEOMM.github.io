import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    order: z.number(),
    summary: z.string(),
    kind: z.string(),
    org: z.string().optional(),
    status: z.string().optional(),
    role: z.string().optional(),
    result: z.string().optional(),
    stack: z.array(z.string()),
    period: z.coerce.string().optional(),
    cover: z.string().optional(),          // card + top of detail page: /projects/<file>.jpg|.gif|.mp4 (file in public/projects/)
    video: z.string().optional(),          // main video on the detail page: YouTube embed URL or /projects/<file>.mp4
    gallery: z.array(z.string()).default([]), // extra photos on the detail page
    highlights: z.array(z.string()).default([]), // up to 3 short lines on the detail page
    links: z.array(z.object({ name: z.string(), url: z.string() })).optional(),
    draft: z.boolean().default(false),     // true = hidden from the site
  }),
});

export const collections = { projects };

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
    period: z.string().optional(),
    status: z.string().optional(),
    role: z.string().optional(),
    result: z.string().optional(),
    stack: z.array(z.string()),
    image: z.string().optional(),          // e.g. /projects/quadruped.gif (put the file in public/projects/)
    video: z.string().optional(),          // YouTube embed URL, e.g. https://www.youtube.com/embed/xxxx
    links: z.array(z.object({ name: z.string(), url: z.string() })).optional(),
    draft: z.boolean().default(false),     // true = hidden from the site
  }),
});

export const collections = { projects };

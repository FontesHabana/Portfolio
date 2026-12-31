import { defineCollection, z } from 'astro:content';

const projects = defineCollection({
  schema: z.object({
    title: z.string(),
    subtitle: z.string(),
    imgbg: z.string().optional(),
    imgfront: z.string().optional(),
    deploy: z.string().url().nullable().optional().default(null),
    github: z.string().url().nullable().optional().default(null),
    tech: z.array(z.string()),
    gallery: z.array(z.string()).default([]),
    main: z.boolean().default(false),
    order: z.number().default(99),
    link: z.string(),
  }),
});

const work = defineCollection({
  schema: z.object({
    company: z.string(),
    location: z.string().optional(),
    position: z.string(),
    startdate: z.string(),
    enddate: z.string(),
    order: z.number().default(99),
    achivements: z.array(z.string().optional()),
  }),
});

const studies = defineCollection({
  schema: z.object({
    company: z.string(),
    location: z.string().optional(),
    level: z.string(),
    startdate: z.string(),
    enddate: z.string(),
    order: z.number().default(99),
    achivements: z.array(z.string().optional()),
  }),
});

export const collections = { projects, work, studies };

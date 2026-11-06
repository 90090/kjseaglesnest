import { defineCollection } from 'astro:content';
import { glob, file } from 'astro/loaders';
import { z } from 'astro/zod';

// Theme of the Month: one Markdown file per month in src/content/themes/
// Every field except `month` and `themes` is optional; empty ones are hidden on the site.
const themes = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/themes' }),
  schema: z.object({
    month: z.string().regex(/^\d{4}-\d{2}$/, 'Use YYYY-MM, e.g. 2026-11'),
    themes: z.string(),
    color: z.string().optional(),
    shape: z.string().optional(),
    number: z.coerce.string().optional(),
    letters: z.string().optional(),
    position: z.string().optional(),
    object: z.string().optional(),
    specialDays: z.string().optional(),
  }),
});

// Staff: one Markdown file per person in src/content/staff/
const staff = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/staff' }),
  schema: ({ image }) =>
    z.object({
      name: z.string(),
      role: z.string(),
      order: z.number().default(100),
      photo: image().optional(),
      photoAlt: z.string().optional(),
      certifications: z.array(z.string()).default([]),
      signsASL: z.boolean().default(false),
    }),
});

// FAQs: src/content/faqs.json
const faqs = defineCollection({
  loader: file('./src/content/faqs.json'),
  schema: z.object({
    category: z.string(),
    question: z.string(),
    answer: z.string(),
    order: z.number(),
    cta: z.enum(['tour']).optional(),
  }),
});

// Parent testimonials: src/content/testimonials.json
const testimonials = defineCollection({
  loader: file('./src/content/testimonials.json'),
  schema: z.object({
    quote: z.string(),
    name: z.string(),
    relation: z.string(),
    featured: z.boolean().default(true),
  }),
});

export const collections = { themes, staff, faqs, testimonials };
import { defineCollection } from 'astro:content';
import { glob, file } from 'astro/loaders';
import { z } from 'astro/zod';
import { CATEGORIES, MOODS, PROPS, SCREENS } from './lib/vocab';

const url = z.url({ protocol: /^https?$/ });

const scene = z.strictObject({
  screen: z.enum(SCREENS),
  lines: z.array(z.string().max(28)).max(3).optional(),
  clock: z.string().regex(/^([01]\d|2[0-3]):[0-5]\d$/, 'clock must be "HH:MM" (24h)'),
  mood: z.enum(MOODS),
  props: z.array(z.enum(PROPS)).max(4).optional(),
  robots: z.number().int().min(0).max(6).optional(),
  headline: z.string().max(30).optional(),
  device: z.enum(['monitor', 'phone']).optional(),
});

const milestones = defineCollection({
  // Folder name is the id: 2022-11-30-chatgpt/index.md -> "2022-11-30-chatgpt".
  loader: glob({
    base: './src/content/milestones',
    pattern: '*/index.md',
    generateId: ({ entry }) => entry.replace(/\/index\.md$/, ''),
  }),
  schema: ({ image }) => {
    const side = z.strictObject({
      text: z.string().min(1),
      alt: z.string().min(1).optional(),
      scene: scene.optional(),
      image: image().optional(),
    });
    return z
      .strictObject({
        title: z.string().min(1),
        date: z.coerce.date(),
        company: z.string().min(1),
        category: z.enum(CATEGORIES),
        tier: z.union([z.literal(1), z.literal(2)]),
        summary: z.string().min(1).max(160),
        note: z.string().optional(),
        before: side,
        after: side,
        sources: z.array(url).min(1),
      })
      .superRefine((m, ctx) => {
        if (m.tier !== 1) return;
        for (const key of ['before', 'after'] as const) {
          const s = m[key];
          if (!s.scene && !s.image) ctx.addIssue({ code: 'custom', path: [key], message: 'tier 1 needs a scene or an image' });
          if (!s.alt) ctx.addIssue({ code: 'custom', path: [key, 'alt'], message: 'tier 1 needs alt text' });
        }
      });
  },
});

// Spanish text for a milestone: <id>/index.es.md, the same folder as its index.md. Missing fields fall back to English.
const milestonesEs = defineCollection({
  loader: glob({
    base: './src/content/milestones',
    pattern: '*/index.es.md',
    generateId: ({ entry }) => entry.replace(/\/index\.es\.md$/, ''),
  }),
  schema: () => {
    const side = z.strictObject({ text: z.string().min(1), alt: z.string().min(1).optional() });
    return z.strictObject({
      title: z.string().min(1),
      summary: z.string().min(1).max(200),
      note: z.string().optional(),
      before: side,
      after: side,
    });
  },
});

const metrics = defineCollection({
  loader: file('src/data/metrics.json'),
  schema: z.object({
    label: z.string(),
    label_es: z.string().optional(),
    format: z.enum(['count', 'percent', 'usd', 'minutes', 'tokens']),
    source: url,
    note: z.string().optional(),
    points: z
      .array(z.object({ date: z.coerce.date(), value: z.number(), source: url, note: z.string().optional(), note_es: z.string().optional() }))
      .min(1),
  }),
});

export const collections = { milestones, milestonesEs, metrics };

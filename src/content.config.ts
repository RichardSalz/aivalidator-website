import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { parse } from 'yaml';

// ---------------------------------------------------------------------------
// Shared data: the ids every piece of content may reference.
// An unknown id fails the build.
// ---------------------------------------------------------------------------

function readIds(file: string): [string, ...string[]] {
  const data = parse(readFileSync(resolve(process.cwd(), 'src/data', file), 'utf8')) as { id: string }[];
  const ids = data.map((entry) => entry.id);
  if (ids.length === 0) throw new Error(`src/data/${file} has no entries`);
  return ids as [string, ...string[]];
}

const obligationId = z.enum(readIds('obligations.yaml'));
const situationId = z.enum(readIds('situations.yaml'));
const tagId = z.enum(readIds('tags.yaml'));

const lang = z.enum(['hu', 'en', 'nl']);
const jurisdiction = z.enum(['eu', 'hu', 'nl']);

const source = z.object({
  label: z.string(),
  url: z.url(),
  reference: z.string().optional(),
  accessed: z.coerce.date(),
});

const review = z.object({
  status: z.enum(['draft', 'in-review', 'reviewed']),
  reviewer: z.string().optional(),
  date: z.coerce.date().optional(),
});

const changelogEntry = z.object({
  date: z.coerce.date(),
  note: z.string(),
});

// ---------------------------------------------------------------------------
// Guide: the evergreen plain-language guide, one file per module.
// ---------------------------------------------------------------------------

const guide = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/guide' }),
  schema: z
    .object({
      title: z.string(),
      summary: z.string(),
      order: z.number().int().positive(),
      lang,
      translationKey: z.string(),
      jurisdiction: z.array(jurisdiction).min(1),
      sources: z.array(source).default([]),
      lastChecked: z.coerce.date().optional(),
      review: review.optional(),
      obligations: z.array(obligationId).default([]),
      appliesTo: z.array(situationId).default([]),
      changelog: z.array(changelogEntry).default([]),
      draft: z.boolean().default(false),
      /** Listed with its title and summary, but the text is not written yet. */
      placeholder: z.boolean().default(false),
    })
    .superRefine((data, ctx) => {
      // A finished, published module must be traceable.
      if (data.draft || data.placeholder) return;
      if (data.sources.length === 0) {
        ctx.addIssue({ code: 'custom', path: ['sources'], message: 'A published guide module needs at least one source.' });
      }
      if (!data.lastChecked) {
        ctx.addIssue({ code: 'custom', path: ['lastChecked'], message: 'A published guide module needs a lastChecked date.' });
      }
      if (!data.review) {
        ctx.addIssue({ code: 'custom', path: ['review'], message: 'A published guide module needs a review status.' });
      }
    }),
});

// ---------------------------------------------------------------------------
// Articles: weekly news and views.
// ---------------------------------------------------------------------------

const articles = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/articles' }),
  schema: z
    .object({
      title: z.string(),
      description: z.string(),
      /** A future date schedules the article: it is left out until that day's build. */
      date: z.coerce.date(),
      updated: z.coerce.date().optional(),
      lang,
      translationKey: z.string().optional(),
      type: z.enum(['news', 'explainer', 'opinion']),
      tags: z.array(tagId).min(1),
      /** translationKeys of related guide modules. */
      relatedGuide: z.array(z.string()).default([]),
      obligations: z.array(obligationId).default([]),
      appliesTo: z.array(situationId).default([]),
      sources: z.array(source).default([]),
      draft: z.boolean().default(false),
    })
    .superRefine((data, ctx) => {
      if (data.type === 'news' && data.sources.length === 0) {
        ctx.addIssue({ code: 'custom', path: ['sources'], message: 'A news article needs at least one source.' });
      }
    }),
});

export const collections = { guide, articles };

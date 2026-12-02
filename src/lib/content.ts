import { getCollection, type CollectionEntry } from 'astro:content';
import type { Locale } from '../i18n';

export type GuideEntry = CollectionEntry<'guide'>;
export type ArticleEntry = CollectionEntry<'articles'>;

/** "hu/mi-az-ai-act" → "mi-az-ai-act" (the language folder is not part of the URL). */
export function slugOf(entry: { id: string }): string {
  return entry.id.split('/').slice(1).join('/');
}

const STALE_AFTER_DAYS = 90;

/** Guide modules for one language, in order. Drafts are left out of production builds. */
export async function getGuide(locale: Locale = 'hu'): Promise<GuideEntry[]> {
  const entries = await getCollection('guide', ({ data }) => {
    if (data.lang !== locale) return false;
    return import.meta.env.PROD ? !data.draft : true;
  });

  for (const { id, data } of entries) {
    if (data.placeholder || data.draft) continue;
    if (data.review?.status !== 'reviewed') {
      console.warn(`[guide] ${id} is published but not yet reviewed.`);
    }
    if (data.lastChecked) {
      const age = (Date.now() - data.lastChecked.getTime()) / 86_400_000;
      if (age > STALE_AFTER_DAYS) {
        console.warn(`[guide] ${id} was last checked ${Math.floor(age)} days ago.`);
      }
    }
  }

  return entries.sort((a, b) => a.data.order - b.data.order);
}

/** Articles for one language, newest first. Drafts and future-dated articles are left out of production builds. */
export async function getArticles(locale: Locale = 'hu'): Promise<ArticleEntry[]> {
  const now = new Date();
  const entries = await getCollection('articles', ({ data }) => {
    if (data.lang !== locale) return false;
    if (!import.meta.env.PROD) return true;
    return !data.draft && data.date <= now;
  });
  return entries.sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
}

export function guideHref(entry: GuideEntry): string {
  return `/utmutato/${slugOf(entry)}/`;
}

export function articleHref(entry: ArticleEntry): string {
  return `/cikkek/${slugOf(entry)}/`;
}

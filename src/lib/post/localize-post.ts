import { posts, type JobPost, type PostTranslation } from '@/db/schema';
import { sql } from 'drizzle-orm';
import type { AppLocale } from '@/i18n/routing';

export type LocalizedPost = Omit<JobPost, 'translation'>;

// Gives the texts in the language of the page. An offer without them keeps its own language,
// and `language` says which one is shown
export function localizePost<T extends { translation: Partial<PostTranslation> | null }>(
  { translation, ...post }: T,
  locale: AppLocale
): Omit<T, 'translation'> {
  return translation?.language === locale ? { ...post, ...translation } : post;
}

// The same for queries that read only the position
export const selectPosition = (locale: AppLocale) =>
  sql<string>`case when ${posts.translation}->>'language' = ${locale} then ${posts.translation}->>'position' else ${posts.position} end`;

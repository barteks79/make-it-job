import { posts, type JobPost, type PostTranslation } from '@/db/schema';
import { sql } from 'drizzle-orm';
import { convertSalary, getSalaryRatio } from '@/lib/salary';
import { routing, type AppLocale } from '@/i18n/routing';

export type LocalizedPost = Omit<JobPost, 'translation'>;

type TranslatedPost = Pick<JobPost, 'language' | 'salary'> & {
  translation: Partial<PostTranslation> | null;
};

// Gives the texts and the salary in the language of the page. An offer without them keeps its own
// texts, `language` says which ones are shown, and its salary is converted
export function localizePost<T extends TranslatedPost>(
  { translation, ...post }: T,
  locale: AppLocale
): Omit<T, 'translation'> {
  return translation?.language === locale
    ? { ...post, ...translation }
    : { ...post, salary: convertSalary(post.salary, post.language, locale) };
}

// The same for queries that read only the position
export const selectPosition = (locale: AppLocale) =>
  sql<string>`case when ${posts.translation}->>'language' = ${locale} then ${posts.translation}->>'position' else ${posts.position} end`;

// The same for queries that read, compare or sort by the salary
export function selectSalary(locale: AppLocale) {
  const converted = routing.locales
    .filter(language => language !== locale)
    .map(
      language =>
        sql`when ${posts.language} = ${language} then floor(${posts.salary} * ${getSalaryRatio(language, locale)}::float8 + 0.5)`
    );

  return sql<number>`case when ${posts.translation}->>'language' = ${locale} then (${posts.translation}->>'salary')::float8 ${sql.join(converted, sql` `)} else ${posts.salary} end`.mapWith(
    Number
  );
}

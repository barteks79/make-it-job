import { companies, posts } from '@/db/schema';
import { JOB_TAGS, type JobTag } from '@/config/job-tags';
import { JOB_TYPE_WORDS, WORK_TYPE_WORDS } from '@/config/search-words';
import { routing, type AppLocale } from '@/i18n/routing';
import { parseSalaryParam } from '@/lib/salary';
import { selectSalary } from '@/lib/post/localize-post';
import { PAGE_PARAM } from '@/config/pagination';
import slugify from 'slugify';
import { io } from 'next/cache';
import { getLocale } from 'next-intl/server';
import {
  inArray,
  isNull,
  gte,
  like,
  sql,
  lte,
  and,
  or,
  desc,
  asc,
  type SQL,
  type SQLWrapper
} from 'drizzle-orm';
import type { JobType, Experience, WorkType } from '@/types/job-post';

export type Filters = {
  search: string[];
  location: string[];
  positions: JobTag[];
  jobType: JobType[];
  workType: WorkType[];
  experience: Experience[];
  languages: AppLocale[];
  locale: AppLocale; // of the page, decides about the currency
  salary: { min?: number; max?: number };
  postDate: Date | null;
  sort: 'relevance' | 'latest' | 'high-low' | 'low-high';
};

// Chosen job roles are kept in the address the same way as the sidebar filters
type PositionParams = { [param: string]: string | string[] | undefined };

type FilterParams = {
  q?: string | string[];
  location?: string | string[];
  ['full-time']?: string;
  ['part-time']?: string;
  internship?: string;
  freelance?: string;
  ['on-site']?: string;
  remote?: string;
  hybrid?: string;
  junior?: string;
  mid?: string;
  senior?: string;
  ['lang-en']?: string;
  ['lang-pl']?: string;
  date?: string;
  ['salary-min']?: string;
  ['salary-max']?: string;
  sort?: 'relevance' | 'latest' | 'high-low' | 'low-high';
  [PAGE_PARAM]?: string | string[];
};

export type FilterSearchParams = Promise<FilterParams & PositionParams>;

const MAX_SEARCH_LENGTH = 100;

// "Kraków" and "krakow" become the same text, "ł" is the letter that has no accent to remove
const toPlainText = (text: string) =>
  text.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase().replaceAll('ł', 'l');

const toPlainColumns = (...columns: SQLWrapper[]) =>
  sql`replace(lower(regexp_replace(normalize(concat_ws(' ', ${sql.join(columns, sql`, `)}), NFD), '[\u0300-\u036f]', '', 'g')), 'ł', 'l')`;

// Splits the typed text into words. An address can repeat a param, only the first value counts
const getSearchWords = (param?: string | string[]) =>
  toPlainText([param].flat()[0] ?? '')
    .slice(0, MAX_SEARCH_LENGTH)
    .split(/[\s,]+/)
    .filter(Boolean);

// Every word has to appear somewhere in the text. "%" and "_" are not wildcards here
const containsWords = (text: SQL, words: string[]) =>
  words.map(word => like(text, `%${word.replace(/[\\%_]/g, '\\$&')}%`));

const translatedPosition = sql`${posts.translation}->>'position'`;

// An offer in two languages belongs to both of them
export const isWrittenIn = (language: AppLocale) =>
  sql`(${posts.language} = ${language} or ${posts.translation}->>'language' = ${language})`;

const toPolishWords = (column: SQLWrapper, words: Readonly<Partial<Record<string, string>>>) =>
  sql`case ${column}::text ${sql.join(
    Object.entries(words).map(([value, text]) => sql`when ${value} then ${text}`),
    sql` `
  )} end`;

// Merges database counts with all possible filter values, showing 0 for options with no results.
export const mergeAndSort = <T extends string>(
  allValues: readonly T[],
  results: { type: string; count: number }[]
) => {
  const merged = allValues.map(value => ({
    type: value,
    count: results.find(r => r.type === value)?.count ?? 0
  }));

  return merged.sort((a, b) => {
    if (b.count !== a.count) {
      return b.count - a.count;
    }
    // Sorts alphabetically by type
    return a.type.localeCompare(b.type);
  });
};

// Dynamically constructs a SQL WHERE clause from active filters, optionally excluding a category.
export const buildWhereClause = (
  filters: Filters,
  options?: { exclude?: 'jobType' | 'workType' | 'experience' | 'language' }
): SQL | undefined => {
  const conditions: SQL[] = [isNull(posts.closedAt)];

  // Apply jobType filter if it's not excluded and has values
  if (options?.exclude !== 'jobType' && filters.jobType.length > 0) {
    conditions.push(inArray(posts.jobType, filters.jobType));
  }

  // Apply workType filter if it's not excluded and has values
  if (options?.exclude !== 'workType' && filters.workType.length > 0) {
    conditions.push(inArray(posts.workType, filters.workType));
  }

  // Apply experience filter if it's not excluded and has values
  if (options?.exclude !== 'experience' && filters.experience.length > 0) {
    conditions.push(inArray(posts.experience, filters.experience));
  }

  if (options?.exclude !== 'language' && filters.languages.length > 0) {
    conditions.push(or(...filters.languages.map(isWrittenIn))!);
  }

  if (filters.salary.min) {
    conditions.push(gte(selectSalary(filters.locale), filters.salary.min));
  }

  if (filters.salary.max) {
    conditions.push(lte(selectSalary(filters.locale), filters.salary.max));
  }

  if (filters.postDate) {
    conditions.push(gte(posts.createdAt, filters.postDate));
  }

  if (filters.positions.length > 0) {
    const position = toPlainColumns(posts.position, translatedPosition);
    conditions.push(or(...filters.positions.map(tag => like(position, `%${toPlainText(tag)}%`)))!);
  }

  if (filters.search.length > 0) {
    // A subquery, because the counts in the sidebar are taken from the offers alone
    const companyName = sql`(select ${companies.name} from ${companies} where ${companies.id} = ${posts.companyId})`;
    const text = toPlainColumns(
      posts.position,
      translatedPosition,
      companyName,
      sql`array_to_string(${posts.tags}, ' ')`,
      posts.experience,
      posts.jobType,
      posts.workType,
      toPolishWords(posts.jobType, JOB_TYPE_WORDS),
      toPolishWords(posts.workType, WORK_TYPE_WORDS)
    );
    conditions.push(...containsWords(text, filters.search));
  }

  // The work type is included, because remote offers may have no location
  if (filters.location.length > 0) {
    const text = toPlainColumns(
      posts.location,
      posts.workType,
      toPolishWords(posts.workType, WORK_TYPE_WORDS)
    );
    conditions.push(...containsWords(text, filters.location));
  }

  // Combine all conditions with AND
  return and(...conditions);
};

// Get currently applied filters from searchParams and returns it as a Filters object
export const getAppliedFilters = async (searchParams: FilterSearchParams): Promise<Filters> => {
  const params = await searchParams;
  const ONE_HOUR = 60 * 60 * 1000;
  const ONE_DAY = 24 * ONE_HOUR;

  let postDate: Date | null = null;
  if (params['date']) {
    await io(); // the current time has to be read at request time
    // The filters are the key of the cache. An exact time would be different on every visit
    const now = Math.floor(Date.now() / ONE_HOUR) * ONE_HOUR;

    if (params['date'] === '3days') {
      postDate = new Date(now - 3 * ONE_DAY);
    }
    if (params['date'] === 'week') {
      postDate = new Date(now - 7 * ONE_DAY);
    }
    if (params['date'] === 'month') {
      postDate = new Date(now - 30 * ONE_DAY);
    }
  }

  const sort = params['sort'] ?? 'latest';

  const locale = await getLocale();
  const salary = {
    min: parseSalaryParam(params['salary-min'], locale),
    max: parseSalaryParam(params['salary-max'], locale)
  };

  const jobType: JobType[] = [];
  if (params['full-time']) jobType.push('Full time');
  if (params['part-time']) jobType.push('Part-time');
  if (params['internship']) jobType.push('Internship');
  if (params['freelance']) jobType.push('Freelance');

  const workType: WorkType[] = [];
  if (params['on-site']) workType.push('On-site');
  if (params['remote']) workType.push('Remote');
  if (params['hybrid']) workType.push('Hybrid');

  const experience: Experience[] = [];
  if (params['junior']) experience.push('Junior');
  if (params['mid']) experience.push('Mid');
  if (params['senior']) experience.push('Senior');

  const languages = routing.locales.filter(language => params[`lang-${language}`]);

  const search = getSearchWords(params['q']);
  const location = getSearchWords(params['location']);
  const positions = JOB_TAGS.filter(tag => params[slugify(tag, { lower: true })]);

  return {
    search,
    location,
    positions,
    locale,
    salary,
    jobType,
    workType,
    experience,
    languages,
    postDate,
    sort
  };
};

// The number of the page from the address, 1 when it is missing or wrong
export const getPageNumber = async (searchParams: FilterSearchParams) => {
  const param = [(await searchParams)[PAGE_PARAM]].flat()[0] ?? '';
  return /^[1-9]\d{0,3}$/.test(param) ? Number(param) : 1;
};

export const getSortClause = ({ sort, locale }: Filters): SQL => {
  if (sort === 'high-low') {
    return desc(selectSalary(locale));
  }
  if (sort === 'low-high') {
    return asc(selectSalary(locale));
  }
  // Latest by default
  return desc(posts.createdAt);
};

import 'server-only';

import { db } from '@/db';
import { companies, posts } from '@/db/schema';
import { desc, eq, isNull } from 'drizzle-orm';
import { cacheLife, cacheTag } from 'next/cache';
import { selectPosition, selectSalary } from '@/lib/post/localize-post';
import type { AppLocale } from '@/i18n/routing';

export async function getLatestPosts(limit: number, locale: AppLocale) {
  'use cache';
  cacheLife('hours');
  cacheTag('posts');

  return db
    .select({
      id: posts.id,
      position: selectPosition(locale),
      salary: selectSalary(locale),
      workType: posts.workType,
      companyName: companies.name,
      companyLogo: companies.image
    })
    .from(posts)
    .innerJoin(companies, eq(posts.companyId, companies.id))
    .where(isNull(posts.closedAt))
    .orderBy(desc(posts.createdAt))
    .limit(limit);
}

export type LatestPost = Awaited<ReturnType<typeof getLatestPosts>>[number];

import 'server-only';

import { db } from '@/db';
import { posts } from '@/db/schema';
import { count, sql } from 'drizzle-orm';

import { cacheLife, cacheTag } from 'next/cache';
import { buildWhereClause, type Filters } from '@/lib/filter';

// Numbers for all offers that match the filters, not only for the page that is shown
export async function getPostsSummary(filters: Filters) {
  'use cache';
  cacheLife('hours');
  cacheTag('posts');

  const [summary] = await db
    .select({
      total: count(),
      averageSalary: sql<number>`coalesce(avg(${posts.salary}), 0)`.mapWith(Number),
      minSalary: sql<number>`coalesce(min(${posts.salary}), 0)`.mapWith(Number),
      maxSalary: sql<number>`coalesce(max(${posts.salary}), 0)`.mapWith(Number),
      remote: sql<number>`count(*) filter (where ${posts.workType} = 'Remote')`.mapWith(Number)
    })
    .from(posts)
    .where(buildWhereClause(filters));

  return summary;
}

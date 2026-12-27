import 'server-only';

import { db } from '@/db';
import { companies, posts } from '@/db/schema';
import { desc, eq, isNull } from 'drizzle-orm';
import { cacheLife, cacheTag } from 'next/cache';

export async function getLatestPosts(limit: number) {
  'use cache';
  cacheLife('hours');
  cacheTag('posts');

  return db
    .select({
      id: posts.id,
      position: posts.position,
      salary: posts.salary,
      workType: posts.workType,
      companyName: companies.name
    })
    .from(posts)
    .innerJoin(companies, eq(posts.companyId, companies.id))
    .where(isNull(posts.closedAt))
    .orderBy(desc(posts.createdAt))
    .limit(limit);
}

export type LatestPost = Awaited<ReturnType<typeof getLatestPosts>>[number];

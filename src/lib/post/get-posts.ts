'use server';

import { db } from '@/db';
import { posts, companies } from '@/db/schema';
import { eq } from 'drizzle-orm';

import { cacheLife, cacheTag } from 'next/cache';
import { buildWhereClause, getSortClause, type Filters } from '@/lib/filter';

export async function getPostsWithCompany(filters: Filters) {
  'use cache';
  cacheLife('hours');
  cacheTag('posts');

  return db
    .select({ post: posts, company: { name: companies.name, image: companies.image } })
    .from(posts)
    .innerJoin(companies, eq(posts.companyId, companies.id))
    .where(buildWhereClause(filters))
    .orderBy(getSortClause(filters.sort));
}

export type PostsWithCompanyT = ReturnType<typeof getPostsWithCompany>;

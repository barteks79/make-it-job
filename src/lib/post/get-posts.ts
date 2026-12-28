import 'server-only';

import { db } from '@/db';
import { posts, companies, type JobPost } from '@/db/schema';
import { desc, eq, sql } from 'drizzle-orm';

import { cacheLife, cacheTag } from 'next/cache';
import { OFFERS_PER_PAGE } from '@/config/pagination';
import { buildWhereClause, getSortClause, type Filters } from '@/lib/filter';
import { getPostsSummary } from './get-posts-summary';

// The list shows only the position, the description and the salary, so the long lists of the translation stay in the database
type ListedTranslation = Omit<
  NonNullable<JobPost['translation']>,
  'information' | 'requirements'
>;

// One page of offers, without the columns that only the details show
async function getPosts(filters: Filters, page: number) {
  'use cache';
  cacheLife('hours');
  cacheTag('posts');

  return db
    .select({
      post: {
        id: posts.id,
        position: posts.position,
        description: posts.description,
        experience: posts.experience,
        jobType: posts.jobType,
        workType: posts.workType,
        salary: posts.salary,
        tags: posts.tags,
        language: posts.language,
        translation: sql<ListedTranslation | null>`${posts.translation} - array['information', 'requirements']`.mapWith(
          posts.translation
        ),
        closedAt: posts.closedAt,
        createdAt: posts.createdAt
      },
      company: { name: companies.name, image: companies.image },
      ownerId: companies.ownerId // decides between the Apply and Manage buttons
    })
    .from(posts)
    .innerJoin(companies, eq(posts.companyId, companies.id))
    .where(buildWhereClause(filters))
    // Offers with the same salary need a fixed order, otherwise one could show up on two pages
    .orderBy(getSortClause(filters), desc(posts.createdAt), posts.id)
    .limit(OFFERS_PER_PAGE)
    .offset((page - 1) * OFFERS_PER_PAGE);
}

// A page after the last one, for example from an old link, shows the last one
export async function getPostsPage(filters: Filters, requestedPage: number) {
  const [summary, requestedPosts] = await Promise.all([
    getPostsSummary(filters),
    getPosts(filters, requestedPage)
  ]);

  const pageCount = Math.max(Math.ceil(summary.total / OFFERS_PER_PAGE), 1);
  const page = Math.min(requestedPage, pageCount);

  return {
    posts: page === requestedPage ? requestedPosts : await getPosts(filters, page),
    summary,
    page,
    pageCount
  };
}

export type PostsPage = Awaited<ReturnType<typeof getPostsPage>>;

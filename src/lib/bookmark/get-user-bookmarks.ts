import 'server-only';

import { db } from '@/db';
import { posts, bookmarks, companies } from '@/db/schema';
import { eq, desc } from 'drizzle-orm';
import { cacheTag, cacheLife } from 'next/cache';

// Recently saved or recently posted first
export type BookmarksOrder = 'recent' | 'latest';

export const getUserBookmarks = async ({
  userId,
  order
}: {
  userId: string;
  order: BookmarksOrder;
}) => {
  'use cache';
  cacheTag(`bookmarks:${userId}`, 'posts'); // offers can be edited or closed
  cacheLife('hours');

  return db
    .select()
    .from(posts)
    .innerJoin(bookmarks, eq(posts.id, bookmarks.postId))
    .innerJoin(companies, eq(posts.companyId, companies.id))
    .where(eq(bookmarks.userId, userId))
    .orderBy(desc(order === 'latest' ? posts.createdAt : bookmarks.createdAt));
};

export type UserBookmark = Awaited<ReturnType<typeof getUserBookmarks>>[number];

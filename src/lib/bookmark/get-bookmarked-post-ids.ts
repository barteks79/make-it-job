import 'server-only';

import { db } from '@/db';
import { bookmarks } from '@/db/schema';
import { eq } from 'drizzle-orm';
import { cacheTag, cacheLife } from 'next/cache';

// One query for the whole list of offers instead of one for each of them
export async function getBookmarkedPostIds(userId: string | undefined): Promise<string[]> {
  'use cache';
  cacheTag(`bookmarks:${userId}`);
  cacheLife('hours');

  if (!userId) return [];

  const rows = await db
    .select({ postId: bookmarks.postId })
    .from(bookmarks)
    .where(eq(bookmarks.userId, userId));

  return rows.map(({ postId }) => postId);
}

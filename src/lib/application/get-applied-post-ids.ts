import 'server-only';

import { db } from '@/db';
import { applications } from '@/db/schema';
import { eq } from 'drizzle-orm';
import { cacheTag, cacheLife } from 'next/cache';

// One query for the whole list of offers instead of one for each of them
export async function getAppliedPostIds(userId: string | undefined): Promise<string[]> {
  'use cache';
  cacheTag(`applications:${userId}`);
  cacheLife('hours');

  if (!userId) return [];

  const rows = await db
    .select({ postId: applications.postId })
    .from(applications)
    .where(eq(applications.userId, userId));

  return rows.map(({ postId }) => postId);
}

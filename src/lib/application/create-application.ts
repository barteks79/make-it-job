import 'server-only';

import { db } from '@/db';
import { applications, companies, posts } from '@/db/schema';
import { eq } from 'drizzle-orm';

export type CreateApplicationError = 'NOT_FOUND' | 'CLOSED' | 'OWN_OFFER';

type NewApplication = { postId: string; userId: string };

export async function createApplication({
  postId,
  userId
}: NewApplication): Promise<{ error?: CreateApplicationError }> {
  const [post] = await db
    .select({ closedAt: posts.closedAt, ownerId: companies.ownerId })
    .from(posts)
    .innerJoin(companies, eq(posts.companyId, companies.id))
    .where(eq(posts.id, postId));

  if (!post) return { error: 'NOT_FOUND' };
  if (post.closedAt) return { error: 'CLOSED' };
  if (post.ownerId === userId) return { error: 'OWN_OFFER' };

  // Applying twice (e.g. from two tabs) keeps the first application
  await db.insert(applications).values({ postId, userId }).onConflictDoNothing();
  return {};
}

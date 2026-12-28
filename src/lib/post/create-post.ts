import 'server-only';

import { db } from '@/db';
import { companies, posts, users } from '@/db/schema';
import { eq } from 'drizzle-orm';
import { countJobPosts } from '@/lib/plan/count-job-posts';
import { COMPANY_LIMITS, JOB_POST_LIMITS } from '@/config/pricing';
import type { TOffer } from '@/types/offer-schema';
import { createPostValues } from './create-post-values';

export type CreatePostError = 'LIMIT_REACHED' | 'COMPANY_NOT_ACTIVE';

type CreatePostResult =
  { postId: string; error?: undefined } | { postId?: undefined; error: CreatePostError };

export async function createPost(userId: string, offer: TOffer): Promise<CreatePostResult> {
  return db.transaction(async (tx): Promise<CreatePostResult> => {
    // The lock makes offers sent at the same time wait for each other, so they can't pass the limit
    const [user] = await tx
      .select({ planId: users.plan })
      .from(users)
      .where(eq(users.id, userId))
      .for('update');
    if (!user) throw new Error('The user does not exist');

    const used = await countJobPosts(userId, user.planId, tx);
    if (used >= JOB_POST_LIMITS[user.planId]) return { error: 'LIMIT_REACHED' };

    // The same companies that getCompanyUsage gives to the form
    const activeCompanies = await tx
      .select({ id: companies.id })
      .from(companies)
      .where(eq(companies.ownerId, userId))
      .orderBy(companies.createdAt, companies.id)
      .limit(COMPANY_LIMITS[user.planId]);

    const { companyId } = offer;
    if (!activeCompanies.some(({ id }) => id === companyId)) return { error: 'COMPANY_NOT_ACTIVE' };

    const [{ postId }] = await tx
      .insert(posts)
      .values({ ...createPostValues(offer), companyId })
      .returning({ postId: posts.id });

    return { postId };
  });
}

import 'server-only';

import { db } from '@/db';
import { companies, posts, users } from '@/db/schema';
import { eq } from 'drizzle-orm';
import { countJobPosts } from '@/lib/plan/count-job-posts';
import { updateCompany } from '@/lib/company/update-company';
import { deleteFile } from '@/lib/storage';
import { JOB_POST_LIMITS } from '@/config/pricing';
import type { TOffer } from '@/types/offer-schema';
import { createPostValues } from './create-post-values';

export type CreatePostError = 'LIMIT_REACHED' | 'COMPANY_NAME_TAKEN';

type CreatePostResult =
  | { postId: string; companyId: string; error?: undefined }
  | { postId?: undefined; error: CreatePostError };

// Saves the offer, and the company when it is the first offer of the user
export async function createPost(userId: string, offer: TOffer): Promise<CreatePostResult> {
  const { companyName, companyDescription, companyLogo } = offer;

  let oldLogo: string | null = null;

  const result = await db.transaction(async (tx): Promise<CreatePostResult> => {
    // The lock makes offers sent at the same time wait for each other, so they can't pass the limit
    const [user] = await tx
      .select({ planId: users.plan })
      .from(users)
      .where(eq(users.id, userId))
      .for('update');
    if (!user) throw new Error('The user does not exist');

    const used = await countJobPosts(userId, user.planId, tx);
    if (used >= JOB_POST_LIMITS[user.planId]) return { error: 'LIMIT_REACHED' };

    const [ownedCompany] = await tx
      .select({ id: companies.id })
      .from(companies)
      .where(eq(companies.ownerId, userId))
      .orderBy(companies.createdAt)
      .limit(1);

    const [company] = ownedCompany
      ? [ownedCompany]
      : await tx
          .insert(companies)
          .values({
            name: companyName,
            description: companyDescription,
            image: companyLogo,
            ownerId: userId
          })
          .onConflictDoNothing({ target: companies.name })
          .returning({ id: companies.id });
    if (!company) return { error: 'COMPANY_NAME_TAKEN' };

    if (ownedCompany) {
      const changes = { companyId: company.id, userId, name: companyName, logo: companyLogo };
      const updated = await updateCompany(changes, tx);
      if (updated.error) return { error: updated.error };
      oldLogo = updated.oldLogo;
    }

    const [{ postId }] = await tx
      .insert(posts)
      .values({ ...createPostValues(offer), companyId: company.id })
      .returning({ postId: posts.id });

    return { postId, companyId: company.id };
  });

  if (oldLogo) await deleteFile('logo', oldLogo, userId);
  return result;
}

import 'server-only';

import { db } from '@/db';
import { companies, posts } from '@/db/schema';
import { and, eq, inArray } from 'drizzle-orm';
import { updateCompany } from '@/lib/company/update-company';
import { deleteFile } from '@/lib/storage';
import { toLocalSalary } from '@/lib/salary';
import type { TOffer } from '@/types/offer-schema';
import { createPostValues } from './create-post-values';

type PostOwner = { postId: string; userId: string };

const isOwnPost = ({ postId, userId }: PostOwner) =>
  and(
    eq(posts.id, postId),
    inArray(
      posts.companyId,
      db.select({ id: companies.id }).from(companies).where(eq(companies.ownerId, userId))
    )
  );

export type UpdatePostError = 'OFFER_MISSING' | 'COMPANY_NAME_TAKEN';

type UpdatePostResult =
  { companyId: string; error?: undefined } | { companyId?: undefined; error: UpdatePostError };

// Saves the offer together with the name and the logo of its company
export async function updatePost(owner: PostOwner, offer: TOffer): Promise<UpdatePostResult> {
  const { userId } = owner;
  let oldLogo: string | null = null;

  const result = await db.transaction(async (tx): Promise<UpdatePostResult> => {
    const [post] = await tx
      .select({ companyId: posts.companyId, salary: posts.salary })
      .from(posts)
      .where(isOwnPost(owner));
    if (!post) return { error: 'OFFER_MISSING' };

    const { companyId } = post;
    const changes = { companyId, userId, name: offer.companyName, logo: offer.companyLogo };
    const updated = await updateCompany(changes, tx);
    if (updated.error) return { error: updated.error };
    oldLogo = updated.oldLogo;

    // The form shows a rounded amount. When nobody changed it, the exact one stays
    const isSalaryKept =
      toLocalSalary(post.salary, offer.salaryLanguage) ===
      toLocalSalary(offer.salary, offer.salaryLanguage);
    const salary = isSalaryKept ? post.salary : offer.salary;

    await tx
      .update(posts)
      .set(createPostValues({ ...offer, salary }))
      .where(isOwnPost(owner));
    return { companyId };
  });

  if (oldLogo) await deleteFile('logo', oldLogo, userId);
  return result;
}

// Returns false when the user has no such offer
export async function updatePostClosed(owner: PostOwner, isClosed: boolean) {
  const updated = await db
    .update(posts)
    .set({ closedAt: isClosed ? new Date() : null })
    .where(isOwnPost(owner))
    .returning({ id: posts.id });

  return updated.length > 0;
}

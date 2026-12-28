import 'server-only';

import { db } from '@/db';
import { companies, posts } from '@/db/schema';
import { and, eq, inArray } from 'drizzle-orm';
import { replaceCompanyLogo } from '@/lib/company/company-logo';
import { deleteFile } from '@/lib/storage';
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

// Returns undefined when the user has no such offer
export async function updatePost(owner: PostOwner, offer: TOffer) {
  const { userId } = owner;
  let oldLogo: string | null = null;

  const updated = await db.transaction(async tx => {
    const [post] = await tx
      .update(posts)
      .set(createPostValues(offer))
      .where(isOwnPost(owner))
      .returning({ companyId: posts.companyId });

    if (post) oldLogo = await replaceCompanyLogo({ ...post, userId, logo: offer.companyLogo }, tx);
    return post;
  });

  if (oldLogo) await deleteFile('logo', oldLogo, userId);
  return updated;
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

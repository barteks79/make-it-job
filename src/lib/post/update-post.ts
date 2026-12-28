import 'server-only';

import { db } from '@/db';
import { companies, posts } from '@/db/schema';
import { and, eq, inArray } from 'drizzle-orm';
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

// Leaves the company, because candidates have applied to it. Returns false when the user has no such offer
export async function updatePost(owner: PostOwner, offer: TOffer) {
  const updated = await db
    .update(posts)
    .set(createPostValues(offer))
    .where(isOwnPost(owner))
    .returning({ id: posts.id });

  return updated.length > 0;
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

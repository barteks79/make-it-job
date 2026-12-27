import 'server-only';

import { db } from '@/db';
import { companies, posts } from '@/db/schema';
import { and, eq, inArray } from 'drizzle-orm';
import type { TOffer } from '@/types/offer-schema';

type PostOwner = { postId: string; userId: string };

const isOwnPost = ({ postId, userId }: PostOwner) =>
  and(
    eq(posts.id, postId),
    inArray(
      posts.companyId,
      db.select({ id: companies.id }).from(companies).where(eq(companies.ownerId, userId))
    )
  );

// Both return false when the user has no such offer
export async function updatePost(owner: PostOwner, offer: TOffer) {
  const { position, experience, jobType, workType, salary, location } = offer;
  const { description, tags, information, requirements } = offer;

  const updated = await db
    .update(posts)
    .set({
      position,
      experience,
      jobType,
      workType,
      salary,
      location: location || null,
      description,
      tags,
      information,
      requirements
    })
    .where(isOwnPost(owner))
    .returning({ id: posts.id });

  return updated.length > 0;
}

export async function updatePostClosed(owner: PostOwner, isClosed: boolean) {
  const updated = await db
    .update(posts)
    .set({ closedAt: isClosed ? new Date() : null })
    .where(isOwnPost(owner))
    .returning({ id: posts.id });

  return updated.length > 0;
}

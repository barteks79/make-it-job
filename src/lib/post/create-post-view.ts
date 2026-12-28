import 'server-only';

import { db } from '@/db';
import { companies, posts, postViews } from '@/db/schema';
import { and, eq, isNull, ne, or, sql } from 'drizzle-orm';

type PostView = { postId: string; visitorId: string; userId: string | undefined };

// Saves one view per visitor id and day. The owner's own visits and closed offers don't count
export async function createPostView({ postId, visitorId, userId }: PostView) {
  await db
    .insert(postViews)
    .select(
      db
        .select({
          postId: posts.id,
          viewedOn: sql<string>`(now() at time zone 'UTC')::date`.as('viewedOn'),
          visitorId: sql<string>`${visitorId}::uuid`.as('visitorId')
        })
        .from(posts)
        .innerJoin(companies, eq(posts.companyId, companies.id))
        .where(
          and(
            eq(posts.id, postId),
            isNull(posts.closedAt),
            userId ? or(isNull(companies.ownerId), ne(companies.ownerId, userId)) : undefined
          )
        )
    )
    .onConflictDoNothing();
}

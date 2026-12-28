import 'server-only';

import { db } from '@/db';
import {
  applications,
  companies,
  conversations,
  messages,
  posts,
  postViews
} from '@/db/schema';
import { and, count, desc, eq, sql } from 'drizzle-orm';
import { isUnreadByCompany } from '@/lib/inbox/unread';

type OwnedOffersOptions = { userId: string; offerId?: string };

// Offers of all companies of the user with their numbers. Not cached, so new applications show up right away
export async function getOwnedOffers({ userId, offerId }: OwnedOffersOptions) {
  const views = db
    .select({ postId: postViews.postId, total: count().as('totalViews') })
    .from(postViews)
    .groupBy(postViews.postId)
    .as('views');

  const applicants = db
    .select({
      postId: applications.postId,
      total: count().as('totalApplications'),
      pending: sql<number>`count(*) filter (where ${applications.status} = 'Pending')`
        .mapWith(Number)
        .as('pendingApplications')
    })
    .from(applications)
    .groupBy(applications.postId)
    .as('applicants');

  const replies = db
    .select({ postId: applications.postId, unread: count().as('unreadReplies') })
    .from(messages)
    .innerJoin(conversations, eq(messages.conversationId, conversations.id))
    .innerJoin(applications, eq(conversations.applicationId, applications.id))
    .where(isUnreadByCompany)
    .groupBy(applications.postId)
    .as('replies');

  const rows = await db
    .select({
      post: posts,
      companyName: companies.name,
      companyLogo: companies.image,
      views: views.total,
      applications: applicants.total,
      pending: applicants.pending,
      unreadReplies: replies.unread
    })
    .from(posts)
    .innerJoin(companies, eq(posts.companyId, companies.id))
    .leftJoin(views, eq(views.postId, posts.id))
    .leftJoin(applicants, eq(applicants.postId, posts.id))
    .leftJoin(replies, eq(replies.postId, posts.id))
    .where(and(eq(companies.ownerId, userId), offerId ? eq(posts.id, offerId) : undefined))
    .orderBy(desc(posts.createdAt));

  return rows.map(row => ({
    ...row,
    views: row.views ?? 0,
    applications: row.applications ?? 0,
    pending: row.pending ?? 0,
    unreadReplies: row.unreadReplies ?? 0
  }));
}

export type OwnedOffer = Awaited<ReturnType<typeof getOwnedOffers>>[number];

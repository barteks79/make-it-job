import 'server-only';

import { db } from '@/db';
import {
  applications,
  companies,
  conversations,
  messages,
  posts,
  users,
  type Application
} from '@/db/schema';
import { and, desc, eq, sql } from 'drizzle-orm';
import { isUnreadByCompany } from '@/lib/inbox/unread';

type ApplicantsOptions = {
  offerId: string;
  userId: string; // owner of the offer
  status: Application['status'] | undefined;
};

export async function getApplicants({ offerId, userId, status }: ApplicantsOptions) {
  const unreadReplies = db
    .select({ id: messages.id })
    .from(messages)
    .innerJoin(conversations, eq(messages.conversationId, conversations.id))
    .where(and(eq(conversations.applicationId, applications.id), isUnreadByCompany));

  return db
    .select({
      applicationId: applications.id,
      status: applications.status,
      appliedAt: applications.createdAt,
      hasUnreadReply: sql<boolean>`exists ${unreadReplies}`,
      candidate: {
        name: users.name,
        image: users.image,
        providerImage: users.providerImage,
        profile: users.profile
      }
    })
    .from(applications)
    .innerJoin(users, eq(applications.userId, users.id))
    .innerJoin(posts, eq(applications.postId, posts.id))
    .innerJoin(companies, eq(posts.companyId, companies.id))
    .where(
      and(
        eq(posts.id, offerId),
        eq(companies.ownerId, userId),
        status ? eq(applications.status, status) : undefined
      )
    )
    .orderBy(desc(applications.createdAt));
}

export type ApplicantSummary = Awaited<ReturnType<typeof getApplicants>>[number];

import 'server-only';

import { db } from '@/db';
import { applications, companies, conversations, messages, posts } from '@/db/schema';
import { and, eq, inArray } from 'drizzle-orm';
import { isUnreadByCompany } from '@/lib/inbox/unread';

type ApplicationOwner = { applicationId: string; userId: string };

export const updateReadReplies = async ({ applicationId, userId }: ApplicationOwner) => {
  const ownConversations = db
    .select({ id: conversations.id })
    .from(conversations)
    .innerJoin(applications, eq(conversations.applicationId, applications.id))
    .innerJoin(posts, eq(applications.postId, posts.id))
    .innerJoin(companies, eq(posts.companyId, companies.id))
    .where(and(eq(applications.id, applicationId), eq(companies.ownerId, userId)));

  await db
    .update(messages)
    .set({ readAt: new Date() })
    .where(and(inArray(messages.conversationId, ownConversations), isUnreadByCompany));
};

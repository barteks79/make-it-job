import 'server-only';

import { db } from '@/db';
import { applications, companies, conversations, messages, posts } from '@/db/schema';
import { and, desc, eq, sql } from 'drizzle-orm';
import { isUnreadByCandidate } from './unread';
import { selectPosition } from '@/lib/post/localize-post';
import type { AppLocale } from '@/i18n/routing';

// Not cached, so a new message is visible right after opening the inbox
export async function getConversations(userId: string, locale: AppLocale) {
  const lastMessage = db
    .select({
      sender: messages.sender,
      body: messages.body,
      createdAt: messages.createdAt
    })
    .from(messages)
    .where(eq(messages.conversationId, conversations.id))
    .orderBy(desc(messages.createdAt))
    .limit(1)
    .as('lastMessage');

  const unreadMessages = db
    .select({ id: messages.id })
    .from(messages)
    .where(and(eq(messages.conversationId, conversations.id), isUnreadByCandidate));

  return db
    .select({
      id: conversations.id,
      subject: conversations.subject,
      position: selectPosition(locale),
      companyName: companies.name,
      companyLogo: companies.image,
      lastMessage: {
        sender: lastMessage.sender,
        body: lastMessage.body,
        createdAt: lastMessage.createdAt
      },
      isUnread: sql<boolean>`exists ${unreadMessages}`
    })
    .from(conversations)
    .innerJoin(applications, eq(conversations.applicationId, applications.id))
    .innerJoin(posts, eq(applications.postId, posts.id))
    .innerJoin(companies, eq(posts.companyId, companies.id))
    .innerJoinLateral(lastMessage, sql`true`)
    .where(eq(applications.userId, userId))
    .orderBy(desc(lastMessage.createdAt));
}

export type ConversationSummary = Awaited<ReturnType<typeof getConversations>>[number];

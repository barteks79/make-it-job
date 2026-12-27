import 'server-only';

import { db } from '@/db';
import { applications, conversations, messages } from '@/db/schema';
import { and, eq, inArray } from 'drizzle-orm';
import { isUnreadByCandidate } from './unread';

type ConversationOwner = { conversationId: string; userId: string };

export const updateReadMessages = async ({ conversationId, userId }: ConversationOwner) => {
  const ownConversation = db
    .select({ id: conversations.id })
    .from(conversations)
    .innerJoin(applications, eq(conversations.applicationId, applications.id))
    .where(and(eq(conversations.id, conversationId), eq(applications.userId, userId)));

  await db
    .update(messages)
    .set({ readAt: new Date() })
    .where(and(inArray(messages.conversationId, ownConversation), isUnreadByCandidate));
};

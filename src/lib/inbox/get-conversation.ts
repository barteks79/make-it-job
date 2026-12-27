import 'server-only';

import { z } from 'zod';
import { db } from '@/db';
import { applications, companies, conversations, messages, posts } from '@/db/schema';
import { and, asc, eq } from 'drizzle-orm';

type ConversationOwner = { conversationId: string; userId: string };

// Finds only conversations of this user, so other people's messages can't be opened by their id
export async function getConversation({ conversationId, userId }: ConversationOwner) {
  if (!z.uuid().safeParse(conversationId).success) return undefined;

  const [conversation] = await db
    .select({
      id: conversations.id,
      subject: conversations.subject,
      status: applications.status,
      post: { id: posts.id, position: posts.position },
      companyName: companies.name
    })
    .from(conversations)
    .innerJoin(applications, eq(conversations.applicationId, applications.id))
    .innerJoin(posts, eq(applications.postId, posts.id))
    .innerJoin(companies, eq(posts.companyId, companies.id))
    .where(and(eq(conversations.id, conversationId), eq(applications.userId, userId)));

  if (!conversation) return undefined;

  const conversationMessages = await db
    .select({
      id: messages.id,
      sender: messages.sender,
      body: messages.body,
      readAt: messages.readAt,
      createdAt: messages.createdAt
    })
    .from(messages)
    .where(eq(messages.conversationId, conversationId))
    .orderBy(asc(messages.createdAt));

  return { ...conversation, messages: conversationMessages };
}

export type ConversationDetails = NonNullable<Awaited<ReturnType<typeof getConversation>>>;
export type ConversationMessage = ConversationDetails['messages'][number];

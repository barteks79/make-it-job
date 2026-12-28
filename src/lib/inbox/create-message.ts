import 'server-only';

import { desc, eq } from 'drizzle-orm';
import { db } from '@/db';
import { conversations, messages, type NewMessage } from '@/db/schema';
import { MAX_UNANSWERED_MESSAGES } from '@/config/inbox';

export type Transaction = Parameters<Parameters<typeof db.transaction>[0]>[0];
export type CreateMessageResult = { error?: 'NO_ANSWER' };

type MessageValues = Pick<NewMessage, 'conversationId' | 'sender' | 'body'>;

export async function createMessage(
  tx: Transaction,
  { conversationId, sender, body }: MessageValues
): Promise<CreateMessageResult> {
  // The lock stops messages sent at once from getting over the limit together
  await tx
    .select({ id: conversations.id })
    .from(conversations)
    .where(eq(conversations.id, conversationId))
    .for('update');

  const lastMessages = await tx
    .select({ sender: messages.sender })
    .from(messages)
    .where(eq(messages.conversationId, conversationId))
    .orderBy(desc(messages.createdAt))
    .limit(MAX_UNANSWERED_MESSAGES);

  const isLimitReached =
    lastMessages.length === MAX_UNANSWERED_MESSAGES &&
    lastMessages.every(message => message.sender === sender);
  if (isLimitReached) return { error: 'NO_ANSWER' };

  // Not the default time of the database, which is the start of the transaction, so before the lock
  await tx.insert(messages).values({ conversationId, sender, body, createdAt: new Date() });
  return {};
}

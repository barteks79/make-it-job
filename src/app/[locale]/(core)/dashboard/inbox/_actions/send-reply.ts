'use server';

import { auth } from '@/lib/auth';
import { headers } from 'next/headers';
import { unauthorized } from 'next/navigation';
import { refresh } from 'next/cache';

import { createCandidateMessage } from '@/lib/inbox/create-candidate-message';
import { getConversation } from '@/lib/inbox/get-conversation';
import { MAX_UNANSWERED_MESSAGES } from '@/config/inbox';
import { replySchema, type TReply } from '@/types/reply-schema';
import { errorMessage } from '@/lib/error-message';

export async function sendReply(
  conversationId: string,
  values: TReply
): Promise<{ error?: string }> {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) unauthorized();

  const { data, error: validationError } = replySchema.safeParse(values);
  if (validationError) return { error: validationError.issues[0].message };

  try {
    const conversation = await getConversation({ conversationId, userId: session.user.id });
    if (!conversation) return { error: errorMessage('conversationMissing') };

    const { error } = await createCandidateMessage({ conversationId, body: data.body });
    if (error) return { error: errorMessage('noAnswerYet', MAX_UNANSWERED_MESSAGES) };
  } catch (error) {
    console.error('Saving a reply failed', error);
    return { error: errorMessage('messageNotSent') };
  }

  refresh();
  return {};
}

'use server';

import { auth } from '@/lib/auth';
import { headers } from 'next/headers';
import { unauthorized } from 'next/navigation';
import { refresh } from 'next/cache';

import { createCompanyMessage } from '@/lib/hiring/create-company-message';
import { getApplicant } from '@/lib/hiring/get-applicant';
import { MAX_UNANSWERED_MESSAGES } from '@/config/inbox';
import { firstMessageSchema, type TFirstMessage } from '@/types/first-message-schema';
import { replySchema, type TReply } from '@/types/reply-schema';
import { errorMessage } from '@/lib/error-message';

type SendResult = { error?: string };

export async function sendFirstMessage(
  applicationId: string,
  values: TFirstMessage
): Promise<SendResult> {
  const { data, error } = firstMessageSchema.safeParse(values);
  if (error) return { error: error.issues[0].message };

  return saveMessage(applicationId, data);
}

export async function sendMessage(applicationId: string, values: TReply): Promise<SendResult> {
  const { data, error } = replySchema.safeParse(values);
  if (error) return { error: error.issues[0].message };

  return saveMessage(applicationId, data);
}

async function saveMessage(
  applicationId: string,
  message: TReply & Partial<TFirstMessage>
): Promise<SendResult> {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) unauthorized();

  try {
    const applicant = await getApplicant({ applicationId, userId: session.user.id });
    if (!applicant) return { error: errorMessage('applicationMissing') };

    const { error } = await createCompanyMessage({ applicationId, ...message });
    if (error) return { error: errorMessage('noAnswerYet', MAX_UNANSWERED_MESSAGES) };
  } catch (error) {
    console.error('Saving a message to a candidate failed', error);
    return { error: errorMessage('messageNotSent') };
  }

  refresh();
  return {};
}

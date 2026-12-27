'use server';

import { z } from 'zod';
import { auth } from '@/lib/auth';
import { headers } from 'next/headers';
import { unauthorized } from 'next/navigation';
import { refresh } from 'next/cache';

import { updateReadMessages } from '@/lib/inbox/update-read-messages';

export async function markAsRead(conversationId: string) {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) unauthorized();

  if (!z.uuid().safeParse(conversationId).success) return;

  await updateReadMessages({ conversationId, userId: session.user.id });
  refresh();
}

'use server';

import { z } from 'zod';
import { auth } from '@/lib/auth';
import { headers } from 'next/headers';
import { unauthorized } from 'next/navigation';
import { refresh } from 'next/cache';

import { updateReadReplies } from '@/lib/hiring/update-read-replies';

export async function markRepliesAsRead(applicationId: string) {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) unauthorized();

  if (!z.uuid().safeParse(applicationId).success) return;

  await updateReadReplies({ applicationId, userId: session.user.id });
  refresh();
}

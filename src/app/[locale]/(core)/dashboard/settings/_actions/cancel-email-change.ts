'use server';

import { auth } from '@/lib/auth';
import { deletePendingEmailChange } from '@/lib/email/pending-email-change';
import { headers } from 'next/headers';
import { unauthorized } from 'next/navigation';
import { refresh } from 'next/cache';

// The links from the emails stop working too, see checkEmailChangeLink in lib/auth
export async function cancelEmailChange() {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) unauthorized();

  await deletePendingEmailChange(session.user.id);
  refresh();
}

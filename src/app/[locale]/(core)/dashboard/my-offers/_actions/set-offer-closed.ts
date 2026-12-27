'use server';

import { z } from 'zod';
import { auth } from '@/lib/auth';
import { headers } from 'next/headers';
import { unauthorized } from 'next/navigation';
import { refresh, updateTag } from 'next/cache';

import { updatePostClosed } from '@/lib/post/update-post';
import { errorMessage } from '@/lib/error-message';

export async function setOfferClosed(
  offerId: string,
  isClosed: boolean
): Promise<{ error?: string }> {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) unauthorized();

  if (!z.uuid().safeParse(offerId).success) return { error: errorMessage('offerMissing') };

  try {
    const isUpdated = await updatePostClosed(
      { postId: offerId, userId: session.user.id },
      isClosed
    );
    if (!isUpdated) return { error: errorMessage('offerMissing') };
  } catch (error) {
    console.error('Closing or reopening an offer failed', error);
    return { error: errorMessage('offerNotChanged') };
  }

  updateTag('posts');
  updateTag('filter-categories');
  updateTag(`post:${offerId}`);
  refresh();
  return {};
}

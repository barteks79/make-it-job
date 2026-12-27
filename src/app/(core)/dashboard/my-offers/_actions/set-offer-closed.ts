'use server';

import { z } from 'zod';
import { auth } from '@/lib/auth';
import { headers } from 'next/headers';
import { unauthorized } from 'next/navigation';
import { refresh, updateTag } from 'next/cache';

import { updatePostClosed } from '@/lib/post/update-post';

export async function setOfferClosed(
  offerId: string,
  isClosed: boolean
): Promise<{ error?: string }> {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) unauthorized();

  if (!z.uuid().safeParse(offerId).success) return { error: 'This offer does not exist.' };

  try {
    const isUpdated = await updatePostClosed(
      { postId: offerId, userId: session.user.id },
      isClosed
    );
    if (!isUpdated) return { error: 'This offer does not exist.' };
  } catch (error) {
    console.error('Closing or reopening an offer failed', error);
    return { error: 'The offer was not changed. Please try again.' };
  }

  updateTag('posts');
  updateTag('filter-categories');
  updateTag(`post:${offerId}`);
  refresh();
  return {};
}

'use server';

import { createHmac, randomUUID } from 'node:crypto';
import { z } from 'zod';
import { auth } from '@/lib/auth';
import { headers } from 'next/headers';

import { env } from '@/env';
import { createPostView } from '@/lib/post/create-post-view';

// Statistics are a side effect, so a failure is only logged. Nothing is saved in the browser,
// because a cookie for counting visits would need the visitor's consent
export async function recordPostView(postId: string) {
  if (!z.uuid().safeParse(postId).success) return;

  try {
    const data = await auth.api.getSession({ headers: await headers() });
    const userId = data?.user.id;
    // Nothing tells signed out visitors apart, so each of their visits counts
    const visitorId = userId ? createVisitorId(userId, postId) : randomUUID();

    await createPostView({ postId, visitorId, userId });
  } catch (error) {
    console.error('Saving a view of an offer failed', error);
  }
}

// Always the same for one user and offer, so opening it again on the same day is not a new view.
// It differs between offers and needs the secret, so the table alone doesn't tell who saw what
function createVisitorId(userId: string, postId: string) {
  const hash = createHmac('sha256', env.BETTER_AUTH_SECRET)
    .update(`post-view:${userId}:${postId}`)
    .digest('hex');

  return hash.slice(0, 32).replace(/^(.{8})(.{4})(.{4})(.{4})(.{12})$/, '$1-$2-$3-$4-$5');
}

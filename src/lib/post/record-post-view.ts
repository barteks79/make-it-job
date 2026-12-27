'use server';

import { z } from 'zod';
import { auth } from '@/lib/auth';
import { cookies, headers } from 'next/headers';

import { env } from '@/env';
import { createPostView } from '@/lib/post/create-post-view';
import { VISITOR_COOKIE, VISITOR_COOKIE_LIFETIME } from '@/config/hiring';

// Statistics are a side effect, so a failure is only logged
export async function recordPostView(postId: string) {
  if (!z.uuid().safeParse(postId).success) return;

  try {
    const [data, cookieStore] = await Promise.all([
      auth.api.getSession({ headers: await headers() }),
      cookies()
    ]);

    const savedId = z.uuid().safeParse(cookieStore.get(VISITOR_COOKIE)?.value).data;
    const visitorId = savedId ?? crypto.randomUUID();

    if (!savedId)
      cookieStore.set(VISITOR_COOKIE, visitorId, {
        httpOnly: true,
        sameSite: 'lax',
        secure: env.NODE_ENV === 'production',
        maxAge: VISITOR_COOKIE_LIFETIME
      });

    await createPostView({ postId, visitorId, userId: data?.user.id });
  } catch (error) {
    console.error('Saving a view of an offer failed', error);
  }
}

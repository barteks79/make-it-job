import 'server-only';

import { auth } from '@/lib/auth';
import { getAppliedPostIds } from '@/lib/application/get-applied-post-ids';
import { headers } from 'next/headers';
import { io } from 'next/cache';

export type Viewer = { userId: string | undefined; appliedPostIds: string[] };

// Who is looking at the offers and where they have already applied
export async function getViewer(): Promise<Viewer> {
  await io(); // reading the session checks the current time, so it has to happen at request time
  const data = await auth.api.getSession({ headers: await headers() });
  const userId = data?.user.id;

  return { userId, appliedPostIds: await getAppliedPostIds(userId) };
}

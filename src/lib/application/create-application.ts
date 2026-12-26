import 'server-only';

import { db } from '@/db';
import { applications } from '@/db/schema';

export const createApplication = async ({ postId, userId }: { postId: string; userId: string }) => {
  // Applying twice (e.g. from two tabs) keeps the first application
  await db.insert(applications).values({ postId, userId }).onConflictDoNothing();
};

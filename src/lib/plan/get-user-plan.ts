import 'server-only';

import { db } from '@/db';
import { users } from '@/db/schema';
import { eq } from 'drizzle-orm';
import { FREE_PLAN, PLANS } from '@/config/pricing';

export async function getUserPlan(userId: string) {
  const [user] = await db.select({ planId: users.plan }).from(users).where(eq(users.id, userId));

  return PLANS.find(({ id }) => id === user?.planId) ?? FREE_PLAN;
}

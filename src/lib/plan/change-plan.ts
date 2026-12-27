'use server';

import { z } from 'zod';
import { db } from '@/db';
import { users } from '@/db/schema';
import { eq } from 'drizzle-orm';
import { auth } from '@/lib/auth';
import { headers } from 'next/headers';
import { unauthorized } from 'next/navigation';
import { refresh } from 'next/cache';

import { PLANS, type PlanId } from '@/config/pricing';
import { errorMessage } from '@/lib/error-message';

const planIdSchema = z.enum(PLANS.map(({ id }) => id));

// A demo without payments: anyone can switch to any plan for free. With real payments the plan
// has to be changed only after the payment provider confirms it
export async function changePlan(planId: PlanId): Promise<{ error?: string }> {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) unauthorized();

  const { data: plan } = planIdSchema.safeParse(planId);
  if (!plan) return { error: errorMessage('planMissing') };

  try {
    await db.update(users).set({ plan }).where(eq(users.id, session.user.id));
  } catch (error) {
    console.error('Changing a plan failed', error);
    return { error: errorMessage('planNotChanged') };
  }

  refresh();
  return {};
}

import 'server-only';

import { db } from '@/db';
import { companies, posts } from '@/db/schema';
import { and, count, eq, gte } from 'drizzle-orm';
import { hasMonthlyLimit, type PlanId } from '@/config/pricing';

// Months are counted in UTC, so they start at the same moment for everyone
export function getUsagePeriod(planId: PlanId): { startsAt: Date; endsAt: Date } | null {
  if (!hasMonthlyLimit(planId)) return null;

  const now = new Date();
  const [year, month] = [now.getUTCFullYear(), now.getUTCMonth()];

  return { startsAt: new Date(Date.UTC(year, month)), endsAt: new Date(Date.UTC(year, month + 1)) };
}

// Offers that count towards the limit of the plan
export function getCountedPostsClause(userId: string, planId: PlanId) {
  const period = getUsagePeriod(planId);

  return and(
    eq(companies.ownerId, userId),
    period ? gte(posts.createdAt, period.startsAt) : undefined
  );
}

// `database` can be a transaction
export async function countJobPosts(
  userId: string,
  planId: PlanId,
  database: Pick<typeof db, 'select'> = db
) {
  const [{ used }] = await database
    .select({ used: count() })
    .from(posts)
    .innerJoin(companies, eq(posts.companyId, companies.id))
    .where(getCountedPostsClause(userId, planId));

  return used;
}

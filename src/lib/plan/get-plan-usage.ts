import 'server-only';

import { db } from '@/db';
import { applications, companies, posts, users } from '@/db/schema';
import { count, desc, eq } from 'drizzle-orm';
import { getCountedPostsClause, getUsagePeriod } from './count-job-posts';
import { JOB_POST_LIMITS, PLANS, type Plan } from '@/config/pricing';

// Not cached, because the plan can change outside of the app
export async function getPlanUsage(userId: string) {
  const [user] = await db.select({ planId: users.plan }).from(users).where(eq(users.id, userId));
  const planId = user?.planId ?? 'free';

  const [offers, [{ sentApplications }]] = await Promise.all([
    db
      .select({
        id: posts.id,
        position: posts.position,
        createdAt: posts.createdAt,
        companyName: companies.name
      })
      .from(posts)
      .innerJoin(companies, eq(posts.companyId, companies.id))
      .where(getCountedPostsClause(userId, planId))
      .orderBy(desc(posts.createdAt)),
    db
      .select({ sentApplications: count() })
      .from(applications)
      .where(eq(applications.userId, userId))
  ]);

  const limit = JOB_POST_LIMITS[planId];

  return {
    plan: PLANS.find(({ id }) => id === planId) as Plan,
    jobPosts: {
      offers,
      limit,
      remaining: Math.max(limit - offers.length, 0),
      resetsAt: getUsagePeriod(planId)?.endsAt ?? null
    },
    sentApplications
  };
}

export type PlanUsage = Awaited<ReturnType<typeof getPlanUsage>>;

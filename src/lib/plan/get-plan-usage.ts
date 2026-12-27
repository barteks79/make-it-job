import 'server-only';

import { db } from '@/db';
import { applications, companies, posts } from '@/db/schema';
import { count, desc, eq } from 'drizzle-orm';
import { getCountedPostsClause, getUsagePeriod } from './count-job-posts';
import { getUserPlan } from './get-user-plan';
import { getUsageStatus } from '@/config/usage-status';
import { JOB_POST_LIMITS } from '@/config/pricing';
import { selectPosition } from '@/lib/post/localize-post';
import type { AppLocale } from '@/i18n/routing';

export async function getPlanUsage(userId: string, locale: AppLocale) {
  const plan = await getUserPlan(userId);
  const planId = plan.id;

  const [offers, [{ sentApplications }]] = await Promise.all([
    db
      .select({
        id: posts.id,
        position: selectPosition(locale),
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
    plan,
    jobPosts: {
      offers,
      limit,
      status: getUsageStatus(offers.length, limit),
      remaining: Math.max(limit - offers.length, 0),
      resetsAt: getUsagePeriod(planId)?.endsAt ?? null
    },
    sentApplications
  };
}

export type PlanUsage = Awaited<ReturnType<typeof getPlanUsage>>;

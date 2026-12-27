import 'server-only';

import { db } from '@/db';
import { applications, companies, posts, postViews } from '@/db/schema';
import { and, count, eq, gte, sql } from 'drizzle-orm';
import { ACTIVITY_DAYS } from '@/config/hiring';

const ONE_DAY = 24 * 60 * 60 * 1000;

export type DayActivity = {
  day: string; // YYYY-MM-DD in UTC
  views: number;
  applications: number;
};

type ActivityOptions = { userId: string; offerId?: string };

// Views and applications of the last days, of one offer or of all offers of the user
export async function getOfferActivity({
  userId,
  offerId
}: ActivityOptions): Promise<DayActivity[]> {
  const today = Date.now();
  const days = Array.from({ length: ACTIVITY_DAYS }, (_, idx) =>
    new Date(today - (ACTIVITY_DAYS - 1 - idx) * ONE_DAY).toISOString().slice(0, 10)
  );

  const isOwned = and(
    eq(companies.ownerId, userId),
    offerId ? eq(posts.id, offerId) : undefined
  );
  const appliedOn = sql<string>`to_char(${applications.createdAt} at time zone 'UTC', 'YYYY-MM-DD')`;

  const [views, sentApplications] = await Promise.all([
    db
      .select({ day: postViews.viewedOn, total: count() })
      .from(postViews)
      .innerJoin(posts, eq(postViews.postId, posts.id))
      .innerJoin(companies, eq(posts.companyId, companies.id))
      .where(and(isOwned, gte(postViews.viewedOn, days[0])))
      .groupBy(postViews.viewedOn),
    db
      .select({ day: appliedOn, total: count() })
      .from(applications)
      .innerJoin(posts, eq(applications.postId, posts.id))
      .innerJoin(companies, eq(posts.companyId, companies.id))
      .where(and(isOwned, gte(applications.createdAt, new Date(`${days[0]}T00:00:00Z`))))
      .groupBy(sql`1`)
  ]);

  const viewsByDay = new Map(views.map(({ day, total }) => [day, total]));
  const applicationsByDay = new Map(sentApplications.map(({ day, total }) => [day, total]));

  return days.map(day => ({
    day,
    views: viewsByDay.get(day) ?? 0,
    applications: applicationsByDay.get(day) ?? 0
  }));
}

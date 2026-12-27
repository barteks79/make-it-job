import 'server-only';

import { db } from '@/db';
import { posts, companies } from '@/db/schema';
import { desc, eq, isNull } from 'drizzle-orm';
import { cacheLife, cacheTag } from 'next/cache';

// Only what the landing page shows, so all offers can be sent to the browser and filtered there
export async function getOfferSummaries() {
  'use cache';
  cacheLife('hours');
  cacheTag('posts');

  return db
    .select({
      id: posts.id,
      position: posts.position,
      company: companies.name,
      salary: posts.salary,
      experience: posts.experience,
      jobType: posts.jobType,
      workType: posts.workType
    })
    .from(posts)
    .innerJoin(companies, eq(posts.companyId, companies.id))
    .where(isNull(posts.closedAt))
    .orderBy(desc(posts.createdAt));
}

export type OfferSummary = Awaited<ReturnType<typeof getOfferSummaries>>[number];

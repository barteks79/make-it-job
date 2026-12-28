import 'server-only';

import { db } from '@/db';
import { posts, companies } from '@/db/schema';
import { desc, eq, isNull } from 'drizzle-orm';
import { cacheLife, cacheTag } from 'next/cache';
import { selectPosition, selectSalary } from '@/lib/post/localize-post';
import type { AppLocale } from '@/i18n/routing';

// Only what the landing page shows, so all offers can be sent to the browser and filtered there
export async function getOfferSummaries(locale: AppLocale) {
  'use cache';
  cacheLife('hours');
  cacheTag('posts');

  return db
    .select({
      id: posts.id,
      position: selectPosition(locale),
      company: companies.name,
      companyLogo: companies.image,
      salary: selectSalary(locale),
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

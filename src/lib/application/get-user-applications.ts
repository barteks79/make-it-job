import 'server-only';

import { db } from '@/db';
import { applications, companies, posts, type Application } from '@/db/schema';
import { and, desc, eq } from 'drizzle-orm';
import { cacheTag, cacheLife } from 'next/cache';

export async function getUserApplications({
  userId,
  status
}: {
  userId: string;
  status: Application['status'] | undefined;
}) {
  'use cache';
  cacheTag(`applications:${userId}`, 'posts'); // offers can be edited
  cacheLife('hours');

  return db
    .select({
      application: applications,
      post: posts,
      company: { name: companies.name, image: companies.image }
    })
    .from(applications)
    .innerJoin(posts, eq(applications.postId, posts.id))
    .innerJoin(companies, eq(posts.companyId, companies.id))
    .where(
      and(
        eq(applications.userId, userId),
        status ? eq(applications.status, status) : undefined
      )
    )
    .orderBy(desc(applications.createdAt));
}

export type UserApplication = Awaited<ReturnType<typeof getUserApplications>>[number];

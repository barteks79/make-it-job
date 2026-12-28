'use server';

import { db } from '@/db';
import { posts, companies, type JobPost, type Company } from '@/db/schema';
import { eq } from 'drizzle-orm';

import { cacheLife, cacheTag } from 'next/cache';

export type JobPostWithCompany = {
  post: JobPost;
  company: Company;
};

export async function getPostById(postId: string): Promise<JobPostWithCompany | undefined> {
  'use cache';
  cacheLife('hours');
  cacheTag(`post:${postId}`);

  try {
    const [jobPost] = await db
      .select()
      .from(posts)
      .innerJoin(companies, eq(posts.companyId, companies.id))
      .where(eq(posts.id, postId));

    if (jobPost) cacheTag(`company:${jobPost.company.id}`); // its logo can be changed with another offer
    return jobPost;
  } catch {
    return undefined;
  }
}

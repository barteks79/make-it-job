import 'server-only';

import { db } from '@/db';
import { companies, posts } from '@/db/schema';
import { count, eq, sql } from 'drizzle-orm';

// From the oldest, because a cheaper plan keeps only the first ones active
export const getOwnedCompanies = async (userId: string) => {
  return db
    .select({
      id: companies.id,
      name: companies.name,
      logo: companies.image,
      description: companies.description,
      updatedAt: companies.updatedAt,
      offers: count(posts.id),
      openOffers: sql<number>`count(${posts.id}) filter (where ${posts.closedAt} is null)`.mapWith(
        Number
      )
    })
    .from(companies)
    .leftJoin(posts, eq(posts.companyId, companies.id))
    .where(eq(companies.ownerId, userId))
    .groupBy(companies.id)
    .orderBy(companies.createdAt, companies.id);
};

export type OwnedCompany = Awaited<ReturnType<typeof getOwnedCompanies>>[number];

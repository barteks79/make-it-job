import 'server-only';

import { db } from '@/db';
import { companies } from '@/db/schema';
import { eq } from 'drizzle-orm';

export const getOwnedCompanies = async (userId: string) => {
  return db
    .select({ id: companies.id, name: companies.name })
    .from(companies)
    .where(eq(companies.ownerId, userId))
    .orderBy(companies.createdAt);
};

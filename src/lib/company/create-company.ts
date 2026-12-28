import 'server-only';

import { db } from '@/db';
import { companies, users } from '@/db/schema';
import { count, eq } from 'drizzle-orm';
import { COMPANY_LIMITS } from '@/config/pricing';
import type { TCompany } from '@/types/company-schema';

export type CreateCompanyError = 'LIMIT_REACHED' | 'NAME_TAKEN';

// Returns what went wrong, or undefined when the company is saved
export async function createCompany(userId: string, { name, description, logo }: TCompany) {
  return db.transaction(async (tx): Promise<CreateCompanyError | undefined> => {
    // The lock makes companies sent at the same time wait for each other, so they can't pass the limit
    const [user] = await tx
      .select({ planId: users.plan })
      .from(users)
      .where(eq(users.id, userId))
      .for('update');
    if (!user) throw new Error('The user does not exist');

    const [{ owned }] = await tx
      .select({ owned: count() })
      .from(companies)
      .where(eq(companies.ownerId, userId));
    if (owned >= COMPANY_LIMITS[user.planId]) return 'LIMIT_REACHED';

    const created = await tx
      .insert(companies)
      .values({ name, description, image: logo, ownerId: userId })
      .onConflictDoNothing({ target: companies.name })
      .returning({ id: companies.id });

    return created.length > 0 ? undefined : 'NAME_TAKEN';
  });
}

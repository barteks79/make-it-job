import 'server-only';

import { db } from '@/db';
import { companies } from '@/db/schema';
import { and, eq, ne } from 'drizzle-orm';
import { deleteFile } from '@/lib/storage';
import type { TCompany } from '@/types/company-schema';

type CompanyOwner = { companyId: string; userId: string };

export type UpdateCompanyError = 'COMPANY_MISSING' | 'NAME_TAKEN';

// Changes the company in all its offers. Returns what went wrong, or undefined when it is saved
export async function updateCompany(
  { companyId, userId }: CompanyOwner,
  { name, description, logo }: TCompany // without a logo the current one stays
): Promise<UpdateCompanyError | undefined> {
  const isOwnCompany = and(eq(companies.id, companyId), eq(companies.ownerId, userId));
  let oldLogo: string | null = null;

  const error = await db.transaction(async (tx): Promise<UpdateCompanyError | undefined> => {
    const [company] = await tx
      .select({ logo: companies.image })
      .from(companies)
      .where(isOwnCompany)
      .for('update');
    if (!company) return 'COMPANY_MISSING';

    // Names are unique in the database too, this only gives a clear message
    const [namesake] = await tx
      .select({ id: companies.id })
      .from(companies)
      .where(and(eq(companies.name, name), ne(companies.id, companyId)));
    if (namesake) return 'NAME_TAKEN';

    await tx.update(companies).set({ name, description, image: logo }).where(isOwnCompany);
    if (logo !== undefined && logo !== company.logo) oldLogo = company.logo;
  });

  if (oldLogo) await deleteFile('logo', oldLogo, userId);
  return error;
}

import 'server-only';

import { db } from '@/db';
import { companies } from '@/db/schema';
import { and, eq, ne } from 'drizzle-orm';

type CompanyChanges = {
  companyId: string;
  userId: string;
  name: string;
  logo: string | null | undefined; // undefined leaves the current one
};

type UpdateCompanyResult =
  { oldLogo: string | null; error?: undefined } | { oldLogo?: undefined; error: 'COMPANY_NAME_TAKEN' };

// Changes the company in all its offers. Gives back the key of a replaced logo, so that the file can be
// deleted after the transaction
export async function updateCompany(
  { companyId, userId, name, logo }: CompanyChanges,
  transaction: Pick<typeof db, 'select' | 'update'>
): Promise<UpdateCompanyResult> {
  const isOwnCompany = and(eq(companies.id, companyId), eq(companies.ownerId, userId));
  const [company] = await transaction
    .select({ name: companies.name, logo: companies.image })
    .from(companies)
    .where(isOwnCompany)
    .for('update');
  if (!company) throw new Error('The user does not own this company');

  const isLogoChanged = logo !== undefined && logo !== company.logo;
  if (name === company.name && !isLogoChanged) return { oldLogo: null };

  // Names are unique in the database too, this only finds out before it fails the whole transaction
  const [namesake] = await transaction
    .select({ id: companies.id })
    .from(companies)
    .where(and(eq(companies.name, name), ne(companies.id, companyId)));
  if (namesake) return { error: 'COMPANY_NAME_TAKEN' };

  await transaction.update(companies).set({ name, image: logo }).where(isOwnCompany);
  return { oldLogo: isLogoChanged ? company.logo : null };
}

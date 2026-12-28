import 'server-only';

import { db } from '@/db';
import { companies } from '@/db/schema';
import { and, eq } from 'drizzle-orm';
import { getFileExists, isFileOwner } from '@/lib/storage';

// Keys come from the browser, so one could belong to another user or to a file that was never sent
export async function isLogoUploaded(key: string, userId: string) {
  return isFileOwner('logo', key, userId) && (await getFileExists('logo', key));
}

type CompanyLogo = {
  companyId: string;
  userId: string;
  logo: string | null | undefined; // undefined leaves the current one
};

// Returns the key of the previous logo, so that it can be deleted from the storage after the transaction
export async function replaceCompanyLogo(
  { companyId, userId, logo }: CompanyLogo,
  transaction: Pick<typeof db, 'select' | 'update'>
) {
  if (logo === undefined) return null;

  const isOwnCompany = and(eq(companies.id, companyId), eq(companies.ownerId, userId));
  const [company] = await transaction
    .select({ logo: companies.image })
    .from(companies)
    .where(isOwnCompany)
    .for('update');
  if (!company || company.logo === logo) return null;

  await transaction.update(companies).set({ image: logo }).where(isOwnCompany);
  return company.logo;
}

import { auth } from '@/lib/auth';
import { getOwnedCompanies } from '@/lib/company/get-owned-companies';
import { headers } from 'next/headers';
import { unauthorized } from 'next/navigation';
import { io } from 'next/cache';

import { DeleteAccountDialog } from './delete-account-dialog';

export async function DeleteAccount() {
  await io(); // the session check depends on the current time

  // The user types the email shown in the Email section, which also skips the cookie
  const data = await auth.api.getSession({
    headers: await headers(),
    query: { disableCookieCache: true }
  });
  if (!data) unauthorized();

  const companies = await getOwnedCompanies(data.user.id);

  return (
    <DeleteAccountDialog email={data.user.email} companyNames={companies.map(({ name }) => name)} />
  );
}

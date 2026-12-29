'use server';

import { auth } from '@/lib/auth';
import { headers } from 'next/headers';
import { unauthorized } from 'next/navigation';
import { redirect } from '@/i18n/navigation';
import { refresh } from 'next/cache';

import { isLogoUploaded } from '@/lib/company/company-logo';
import { createCompany, type CreateCompanyError } from '@/lib/company/create-company';
import { companySchema, type TCompany } from '@/types/company-schema';
import type { SaveCompanyError } from '../../_components/company-form';
import { errorMessage } from '@/lib/error-message';
import { getActionLocale } from '@/i18n/get-action-locale';

const CREATE_COMPANY_ERRORS: Readonly<Record<CreateCompanyError, SaveCompanyError>> = {
  LIMIT_REACHED: { message: errorMessage('companiesUsedUp') },
  NAME_TAKEN: { message: errorMessage('companyNameTaken'), field: 'name' }
};

// The first company is added on the way to the first offer
const NEXT_PAGES = {
  companies: '/dashboard/my-companies',
  offer: '/dashboard/new-offer'
} as const;

// Opens the next page when the company is saved, otherwise says what went wrong
export async function addCompany(
  nextPage: keyof typeof NEXT_PAGES,
  values: TCompany
): Promise<{ error: SaveCompanyError }> {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) unauthorized();

  const { data, error: validationError } = companySchema.safeParse(values);
  if (validationError) return { error: { message: validationError.issues[0].message } };

  const { id: userId } = session.user;

  try {
    if (data.logo && !(await isLogoUploaded(data.logo, userId)))
      return { error: { message: errorMessage('logoMissing') } };

    const error = await createCompany(userId, data);
    if (error) return { error: CREATE_COMPANY_ERRORS[error] };
  } catch (error) {
    console.error('Adding a company failed', error);
    return { error: { message: errorMessage('companyNotAdded') } };
  }

  refresh(); // the browser keeps visited pages of the dashboard
  const href = nextPage === 'offer' ? NEXT_PAGES.offer : NEXT_PAGES.companies;
  return redirect({ href, locale: await getActionLocale() });
}

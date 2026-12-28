'use server';

import { z } from 'zod';
import { auth } from '@/lib/auth';
import { headers } from 'next/headers';
import { unauthorized } from 'next/navigation';
import { redirect } from '@/i18n/navigation';
import { updateTag } from 'next/cache';

import { isLogoUploaded } from '@/lib/company/company-logo';
import { updateCompany, type UpdateCompanyError } from '@/lib/company/update-company';
import { companySchema, type TCompany } from '@/types/company-schema';
import type { SaveCompanyError } from '../../_components/company-form';
import { errorMessage } from '@/lib/error-message';
import { getActionLocale } from '@/i18n/get-action-locale';

const UPDATE_COMPANY_ERRORS: Readonly<Record<UpdateCompanyError, SaveCompanyError>> = {
  COMPANY_MISSING: { message: errorMessage('companyMissing') },
  NAME_TAKEN: { message: errorMessage('companyNameTaken'), field: 'name' }
};

// Goes back to the list when the company is saved, otherwise says what went wrong
export async function saveCompany(
  companyId: string,
  values: TCompany
): Promise<{ error: SaveCompanyError }> {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) unauthorized();

  if (!z.uuid().safeParse(companyId).success)
    return { error: UPDATE_COMPANY_ERRORS.COMPANY_MISSING };

  const { data, error: validationError } = companySchema.safeParse(values);
  if (validationError) return { error: { message: validationError.issues[0].message } };

  const { id: userId } = session.user;

  try {
    if (data.logo && !(await isLogoUploaded(data.logo, userId)))
      return { error: { message: errorMessage('logoMissing') } };

    const error = await updateCompany({ companyId, userId }, data);
    if (error) return { error: UPDATE_COMPANY_ERRORS[error] };
  } catch (error) {
    console.error('Updating a company failed', error);
    return { error: { message: errorMessage('changesNotSaved') } };
  }

  updateTag('posts'); // lists of offers show the name and the logo
  updateTag(`company:${companyId}`);
  return redirect({ href: '/dashboard/my-companies', locale: await getActionLocale() });
}

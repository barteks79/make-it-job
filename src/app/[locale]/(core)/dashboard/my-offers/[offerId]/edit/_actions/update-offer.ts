'use server';

import { z } from 'zod';
import { auth } from '@/lib/auth';
import { headers } from 'next/headers';
import { unauthorized } from 'next/navigation';
import { redirect } from '@/i18n/navigation';
import { updateTag } from 'next/cache';

import { isLogoUploaded } from '@/lib/company/company-logo';
import { updatePost, type UpdatePostError } from '@/lib/post/update-post';
import { createOfferSchema, type TOfferInput } from '@/types/offer-schema';
import type { SaveOfferError } from '../../../../_components/offer-form';
import { errorMessage } from '@/lib/error-message';
import { getActionLocale } from '@/i18n/get-action-locale';

const UPDATE_POST_ERRORS: Readonly<Record<UpdatePostError, SaveOfferError>> = {
  OFFER_MISSING: { message: errorMessage('offerMissing') },
  COMPANY_NAME_TAKEN: {
    message: errorMessage('companyNameTaken'),
    field: 'companyName'
  }
};

// Goes back to the offer when it is saved, otherwise says what went wrong
export async function updateOffer(
  offerId: string,
  values: TOfferInput
): Promise<{ error: SaveOfferError }> {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) unauthorized();

  if (!z.uuid().safeParse(offerId).success)
    return { error: { message: errorMessage('offerMissing') } };

  const { data, error: validationError } = createOfferSchema({
    needsCompany: false,
    languages: values?.languages,
    salaryLanguage: values?.salaryLanguage
  }).safeParse(values);
  if (validationError) return { error: { message: validationError.issues[0].message } };

  const { id: userId } = session.user;
  let companyId: string;

  try {
    if (data.companyLogo && !(await isLogoUploaded(data.companyLogo, userId)))
      return { error: { message: errorMessage('logoMissing') } };

    const result = await updatePost({ postId: offerId, userId }, data);
    if (result.error) return { error: UPDATE_POST_ERRORS[result.error] };

    ({ companyId } = result);
  } catch (error) {
    console.error('Updating an offer failed', error);
    return { error: { message: errorMessage('changesNotSaved') } };
  }

  updateTag('posts');
  updateTag('filter-categories');
  updateTag(`post:${offerId}`);
  updateTag(`company:${companyId}`); // its name or logo could change
  return redirect({ href: `/dashboard/my-offers/${offerId}`, locale: await getActionLocale() });
}

'use server';

import { auth } from '@/lib/auth';
import { headers } from 'next/headers';
import { unauthorized } from 'next/navigation';
import { redirect } from '@/i18n/navigation';
import { updateTag } from 'next/cache';

import { isLogoUploaded } from '@/lib/company/company-logo';
import { getOwnedCompanies } from '@/lib/company/get-owned-companies';
import { createPost, type CreatePostError } from '@/lib/post/create-post';
import { createOfferSchema, type TOfferInput } from '@/types/offer-schema';
import type { SaveOfferError } from '../../_components/offer-form';
import { errorMessage } from '@/lib/error-message';
import { getActionLocale } from '@/i18n/get-action-locale';

const CREATE_POST_ERRORS: Readonly<Record<CreatePostError, SaveOfferError>> = {
  LIMIT_REACHED: { message: errorMessage('jobPostsUsedUp') },
  COMPANY_NAME_TAKEN: {
    message: errorMessage('companyNameTaken'),
    field: 'companyName'
  }
};

// Opens the new offer when it is saved, otherwise says what went wrong
export async function postOffer(values: TOfferInput): Promise<{ error: SaveOfferError }> {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) unauthorized();

  const { id: userId } = session.user;
  let postId: string;
  let companyId: string;

  try {
    const ownedCompanies = await getOwnedCompanies(userId);
    const schema = createOfferSchema({
      needsCompany: ownedCompanies.length === 0,
      languages: values?.languages,
      salaryLanguage: values?.salaryLanguage
    });

    const { data, error: validationError } = schema.safeParse(values);
    if (validationError) return { error: { message: validationError.issues[0].message } };

    if (data.companyLogo && !(await isLogoUploaded(data.companyLogo, userId)))
      return { error: { message: errorMessage('logoMissing') } };

    const result = await createPost(userId, data);

    if (result.error) return { error: CREATE_POST_ERRORS[result.error] };

    ({ postId, companyId } = result);
  } catch (error) {
    console.error('Saving an offer failed', error);
    return { error: { message: errorMessage('offerNotPosted') } };
  }

  updateTag('posts');
  updateTag('filter-categories');
  updateTag(`company:${companyId}`); // its name or logo could change
  return redirect({ href: `/offers?job=${postId}`, locale: await getActionLocale() });
}

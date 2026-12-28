'use server';

import { auth } from '@/lib/auth';
import { headers } from 'next/headers';
import { unauthorized } from 'next/navigation';
import { redirect } from '@/i18n/navigation';
import { updateTag } from 'next/cache';

import { createPost, type CreatePostError } from '@/lib/post/create-post';
import { createOfferSchema, type TOfferInput } from '@/types/offer-schema';
import type { SaveOfferError } from '../../_components/offer-form';
import { errorMessage } from '@/lib/error-message';
import { getActionLocale } from '@/i18n/get-action-locale';

const CREATE_POST_ERRORS: Readonly<Record<CreatePostError, SaveOfferError>> = {
  LIMIT_REACHED: { message: errorMessage('jobPostsUsedUp') },
  COMPANY_NOT_ACTIVE: { message: errorMessage('companyNotActive'), field: 'companyId' }
};

// Opens the new offer when it is saved, otherwise says what went wrong
export async function postOffer(values: TOfferInput): Promise<{ error: SaveOfferError }> {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) unauthorized();

  const schema = createOfferSchema(values?.languages, values?.salaryLanguage);
  const { data, error: validationError } = schema.safeParse(values);
  if (validationError) return { error: { message: validationError.issues[0].message } };

  let postId: string;

  try {
    const result = await createPost(session.user.id, data);
    if (result.error) return { error: CREATE_POST_ERRORS[result.error] };

    ({ postId } = result);
  } catch (error) {
    console.error('Saving an offer failed', error);
    return { error: { message: errorMessage('offerNotPosted') } };
  }

  updateTag('posts');
  updateTag('filter-categories');
  return redirect({ href: `/offers?job=${postId}`, locale: await getActionLocale() });
}

'use server';

import { z } from 'zod';
import { auth } from '@/lib/auth';
import { headers } from 'next/headers';
import { unauthorized } from 'next/navigation';
import { redirect } from '@/i18n/navigation';
import { updateTag } from 'next/cache';

import { updatePost } from '@/lib/post/update-post';
import { createOfferSchema, type TOfferInput } from '@/types/offer-schema';
import type { SaveOfferError } from '../../../../_components/offer-form';
import { errorMessage } from '@/lib/error-message';
import { getActionLocale } from '@/i18n/get-action-locale';

// Goes back to the offer when it is saved, otherwise says what went wrong
export async function updateOffer(
  offerId: string,
  values: TOfferInput
): Promise<{ error: SaveOfferError }> {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) unauthorized();

  if (!z.uuid().safeParse(offerId).success)
    return { error: { message: errorMessage('offerMissing') } };

  const schema = createOfferSchema(values?.languages, values?.salaryLanguage);
  const { data, error: validationError } = schema.safeParse(values);
  if (validationError) return { error: { message: validationError.issues[0].message } };

  try {
    const isUpdated = await updatePost({ postId: offerId, userId: session.user.id }, data);
    if (!isUpdated) return { error: { message: errorMessage('offerMissing') } };
  } catch (error) {
    console.error('Updating an offer failed', error);
    return { error: { message: errorMessage('changesNotSaved') } };
  }

  updateTag('posts');
  updateTag('filter-categories');
  updateTag(`post:${offerId}`);
  return redirect({ href: `/dashboard/my-offers/${offerId}`, locale: await getActionLocale() });
}

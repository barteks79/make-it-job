'use server';

import { z } from 'zod';
import { auth } from '@/lib/auth';
import { headers } from 'next/headers';
import { redirect, unauthorized } from 'next/navigation';
import { updateTag } from 'next/cache';

import { updatePost } from '@/lib/post/update-post';
import { createOfferSchema, type TOfferInput } from '@/types/offer-schema';
import type { SaveOfferError } from '../../../../_components/offer-form';

// Goes back to the offer when it is saved, otherwise says what went wrong
export async function updateOffer(
  offerId: string,
  values: TOfferInput
): Promise<{ error: SaveOfferError }> {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) unauthorized();

  if (!z.uuid().safeParse(offerId).success)
    return { error: { message: 'This offer does not exist.' } };

  const { data, error: validationError } = createOfferSchema({ needsCompany: false }).safeParse(
    values
  );
  if (validationError) return { error: { message: validationError.issues[0].message } };

  try {
    const isUpdated = await updatePost({ postId: offerId, userId: session.user.id }, data);
    if (!isUpdated) return { error: { message: 'This offer does not exist.' } };
  } catch (error) {
    console.error('Updating an offer failed', error);
    return { error: { message: 'Your changes were not saved. Please try again.' } };
  }

  updateTag('posts');
  updateTag('filter-categories');
  updateTag(`post:${offerId}`);
  redirect(`/dashboard/my-offers/${offerId}`);
}

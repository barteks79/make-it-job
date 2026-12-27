'use server';

import { auth } from '@/lib/auth';
import { headers } from 'next/headers';
import { redirect, unauthorized } from 'next/navigation';
import { updateTag } from 'next/cache';

import { getOwnedCompanies } from '@/lib/company/get-owned-companies';
import { createPost, type CreatePostError } from '@/lib/post/create-post';
import { createOfferSchema, type TOfferInput } from '@/types/offer-schema';

type PostOfferError = { message: string; field?: keyof TOfferInput };

const CREATE_POST_ERRORS: Readonly<Record<CreatePostError, PostOfferError>> = {
  LIMIT_REACHED: { message: 'You have already used all job posts of your plan.' },
  COMPANY_NAME_TAKEN: {
    message: 'A company with this name already exists.',
    field: 'companyName'
  }
};

// Opens the new offer when it is saved, otherwise says what went wrong
export async function postOffer(values: TOfferInput): Promise<{ error: PostOfferError }> {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) unauthorized();

  const { id: userId } = session.user;
  let postId: string;

  try {
    const ownedCompanies = await getOwnedCompanies(userId);
    const schema = createOfferSchema({ needsCompany: ownedCompanies.length === 0 });

    const { data, error: validationError } = schema.safeParse(values);
    if (validationError) return { error: { message: validationError.issues[0].message } };

    const result = await createPost(userId, data);

    if (result.error) return { error: CREATE_POST_ERRORS[result.error] };

    postId = result.postId;
  } catch (error) {
    console.error('Saving an offer failed', error);
    return { error: { message: 'Your offer was not posted. Please try again.' } };
  }

  updateTag('posts');
  updateTag('filter-categories');
  redirect(`/offers?job=${postId}`);
}

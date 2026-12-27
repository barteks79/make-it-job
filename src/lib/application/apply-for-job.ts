'use server';

import { z } from 'zod';
import { auth } from '@/lib/auth';
import { headers } from 'next/headers';
import { unauthorized } from 'next/navigation';
import { updateTag } from 'next/cache';

import {
  createApplication,
  type CreateApplicationError
} from '@/lib/application/create-application';
import { errorMessage } from '@/lib/error-message';

const APPLICATION_ERRORS: Readonly<Record<CreateApplicationError, string>> = {
  NOT_FOUND: errorMessage('offerMissing'),
  CLOSED: errorMessage('offerClosed'),
  OWN_OFFER: errorMessage('ownOffer')
};

export const applyForJob = async (postId: string): Promise<{ error?: string }> => {
  const data = await auth.api.getSession({ headers: await headers() });
  if (!data) unauthorized();

  const { id: userId } = data.user;

  if (!z.uuid().safeParse(postId).success) return { error: APPLICATION_ERRORS.NOT_FOUND };

  try {
    const { error } = await createApplication({ postId, userId });
    if (error) return { error: APPLICATION_ERRORS[error] };
  } catch (error) {
    console.error('Saving an application failed', error);
    return { error: errorMessage('applicationNotSent') };
  }

  // Revalidates the apply buttons & the applications page
  updateTag(`applications:${userId}`);
  return {};
};

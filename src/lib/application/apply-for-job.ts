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

const APPLICATION_ERRORS: Readonly<Record<CreateApplicationError, string>> = {
  NOT_FOUND: 'This offer does not exist.',
  CLOSED: 'This offer has been closed.',
  OWN_OFFER: 'This is your own offer.'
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
    return { error: 'Your application was not sent. Please try again.' };
  }

  // Revalidates the apply buttons & the applications page
  updateTag(`applications:${userId}`);
  return {};
};

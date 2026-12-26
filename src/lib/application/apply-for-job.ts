'use server';

import { z } from 'zod';
import { auth } from '@/lib/auth';
import { headers } from 'next/headers';
import { unauthorized } from 'next/navigation';
import { updateTag } from 'next/cache';

import { createApplication } from '@/lib/application/create-application';

export const applyForJob = async (postId: string): Promise<{ error?: string }> => {
  const data = await auth.api.getSession({ headers: await headers() });
  if (!data) unauthorized();

  const { id: userId } = data.user;

  if (!z.uuid().safeParse(postId).success) return { error: 'This offer does not exist.' };

  try {
    await createApplication({ postId, userId });
  } catch (error) {
    console.error('Saving an application failed', error);
    return { error: 'Your application was not sent. Please try again.' };
  }

  // Revalidates the apply buttons & the applications page
  updateTag(`applications:${userId}`);
  return {};
};

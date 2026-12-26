'use server';

import { auth } from '@/lib/auth';
import { headers } from 'next/headers';
import { unauthorized } from 'next/navigation';
import { isAPIError } from 'better-auth/api';

import { setupPasswordSchema, type TSetupPassword } from '@/types/setup-password-schema';

// Better Auth lets only the server set the first password, so there is no client method for it
export async function setPassword(values: TSetupPassword) {
  const requestHeaders = await headers();

  const session = await auth.api.getSession({ headers: requestHeaders });
  if (!session) unauthorized();

  const { data } = setupPasswordSchema.safeParse(values);
  if (!data) return { success: false };

  try {
    await auth.api.setPassword({
      body: { newPassword: data.password },
      headers: requestHeaders
    });
    return { success: true };
  } catch (error) {
    if (isAPIError(error)) return { success: false };
    throw error;
  }
}

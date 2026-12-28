import { z } from 'zod';
import { errorMessage } from '@/lib/error-message';

export function createChangeEmailSchema(currentEmail: string) {
  return z.object({
    newEmail: z
      .email(errorMessage('invalidEmail'))
      .refine(value => value.toLowerCase() !== currentEmail.toLowerCase(), {
        message: errorMessage('sameEmail')
      })
  });
}

export type TChangeEmail = z.infer<ReturnType<typeof createChangeEmailSchema>>;

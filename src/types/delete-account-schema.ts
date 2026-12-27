import { z } from 'zod';
import { errorMessage } from '@/lib/error-message';

// The user confirms by typing the email of the account
export function createDeleteAccountSchema(email: string) {
  return z.object({
    email: z
      .string()
      .trim()
      .refine(value => value.toLowerCase() === email.toLowerCase(), {
        message: errorMessage('otherEmail')
      })
  });
}

export type TDeleteAccount = z.infer<ReturnType<typeof createDeleteAccountSchema>>;

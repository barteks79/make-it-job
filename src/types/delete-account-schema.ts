import { z } from 'zod';

// The user confirms by typing the email of the account
export function createDeleteAccountSchema(email: string) {
  return z.object({
    email: z
      .string()
      .trim()
      .refine(value => value.toLowerCase() === email.toLowerCase(), {
        message: 'This is not the email of your account.'
      })
  });
}

export type TDeleteAccount = z.infer<ReturnType<typeof createDeleteAccountSchema>>;

import { z } from 'zod';
import { PASSWORD_LENGTH } from '@/config/auth';
import { errorMessage } from '@/lib/error-message';

export const setupPasswordSchema = z
  .object({
    password: z
      .string()
      .min(PASSWORD_LENGTH.min, errorMessage('passwordTooShort', PASSWORD_LENGTH.min))
      .max(PASSWORD_LENGTH.max, errorMessage('passwordTooLong', PASSWORD_LENGTH.max)),
    confirmPassword: z.string()
  })
  .refine(data => data.password === data.confirmPassword, {
    message: errorMessage('passwordsDiffer'),
    path: ['confirmPassword']
  });

export type TSetupPassword = z.infer<typeof setupPasswordSchema>;

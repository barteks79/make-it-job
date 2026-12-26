import { z } from 'zod';
import { PASSWORD_LENGTH, PASSWORD_LENGTH_ERRORS } from '@/config/auth';

export const setupPasswordSchema = z
  .object({
    password: z
      .string()
      .min(PASSWORD_LENGTH.min, PASSWORD_LENGTH_ERRORS.min)
      .max(PASSWORD_LENGTH.max, PASSWORD_LENGTH_ERRORS.max),
    confirmPassword: z.string()
  })
  .refine(data => data.password === data.confirmPassword, {
    message: 'Passwords do not match.',
    path: ['confirmPassword']
  });

export type TSetupPassword = z.infer<typeof setupPasswordSchema>;

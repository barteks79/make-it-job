import { z } from 'zod';
import { PASSWORD_LENGTH } from '@/config/auth';
import { errorMessage } from '@/lib/error-message';

export const SignUpSchema = z
  .object({
    email: z.email(errorMessage('invalidEmail')),
    password: z
      .string()
      .min(PASSWORD_LENGTH.min, errorMessage('passwordTooShort', PASSWORD_LENGTH.min))
      .max(PASSWORD_LENGTH.max, errorMessage('passwordTooLong', PASSWORD_LENGTH.max)),
    confirmPassword: z.string().min(1, errorMessage('confirmPasswordRequired'))
  })
  .refine(data => data.password === data.confirmPassword, {
    message: errorMessage('passwordsDiffer'),
    path: ['confirmPassword']
  });

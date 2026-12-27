import { z } from 'zod';
import { PASSWORD_LENGTH } from '@/config/auth';
import { errorMessage } from '@/lib/error-message';

export const SignInSchema = z.object({
  email: z.email(errorMessage('invalidEmail')),
  password: z
    .string()
    .min(PASSWORD_LENGTH.min, errorMessage('passwordTooShort', PASSWORD_LENGTH.min))
    .max(PASSWORD_LENGTH.max, errorMessage('passwordTooLong', PASSWORD_LENGTH.max))
});

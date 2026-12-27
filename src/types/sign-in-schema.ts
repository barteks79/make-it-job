import { z } from 'zod';
import { PASSWORD_LENGTH, PASSWORD_LENGTH_ERRORS } from '@/config/auth';

export const SignInSchema = z.object({
  email: z.email('Enter a valid email address.'),
  password: z
    .string()
    .min(PASSWORD_LENGTH.min, PASSWORD_LENGTH_ERRORS.min)
    .max(PASSWORD_LENGTH.max, PASSWORD_LENGTH_ERRORS.max)
});

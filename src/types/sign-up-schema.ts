import { z } from 'zod';
import { PASSWORD_LENGTH, PASSWORD_LENGTH_ERRORS } from '@/config/auth';

export const SignUpSchema = z
  .object({
    email: z.email('Enter a valid email address.'),
    password: z
      .string()
      .min(PASSWORD_LENGTH.min, PASSWORD_LENGTH_ERRORS.min)
      .max(PASSWORD_LENGTH.max, PASSWORD_LENGTH_ERRORS.max),
    confirmPassword: z.string().min(1, 'Please confirm your password.')
  })
  .refine(data => data.password === data.confirmPassword, {
    message: 'Passwords do not match.',
    path: ['confirmPassword']
  });

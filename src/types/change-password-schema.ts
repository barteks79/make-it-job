import { z } from 'zod';
import { PASSWORD_LENGTH, PASSWORD_LENGTH_ERRORS } from '@/config/auth';

export const changePasswordSchema = z
  .object({
    currentPassword: z.string().min(1, 'Current password is required.'),
    newPassword: z
      .string()
      .min(PASSWORD_LENGTH.min, PASSWORD_LENGTH_ERRORS.min)
      .max(PASSWORD_LENGTH.max, PASSWORD_LENGTH_ERRORS.max),
    confirmNewPassword: z.string()
  })
  .refine(data => data.newPassword === data.confirmNewPassword, {
    message: 'Passwords do not match.',
    path: ['confirmNewPassword']
  });

export type TChangePassword = z.infer<typeof changePasswordSchema>;

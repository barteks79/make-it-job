import { z } from 'zod';
import { PASSWORD_LENGTH } from '@/config/auth';
import { errorMessage } from '@/lib/error-message';

export const changePasswordSchema = z
  .object({
    currentPassword: z.string().min(1, errorMessage('currentPasswordRequired')),
    newPassword: z
      .string()
      .min(PASSWORD_LENGTH.min, errorMessage('passwordTooShort', PASSWORD_LENGTH.min))
      .max(PASSWORD_LENGTH.max, errorMessage('passwordTooLong', PASSWORD_LENGTH.max)),
    confirmNewPassword: z.string()
  })
  .refine(data => data.newPassword === data.confirmNewPassword, {
    message: errorMessage('passwordsDiffer'),
    path: ['confirmNewPassword']
  });

export type TChangePassword = z.infer<typeof changePasswordSchema>;

import { z } from 'zod';
import { errorMessage } from '@/lib/error-message';

export const forgotPasswordSchema = z.object({
  email: z.email(errorMessage('invalidEmail'))
});

export type TForgotPassword = z.infer<typeof forgotPasswordSchema>;

import { z } from 'zod';
import { errorMessage } from '@/lib/error-message';

// Text fields shared by the forms
export function requiredText(error: string, maxLength: number) {
  return optionalText(maxLength).min(1, error);
}

export function optionalText(maxLength: number) {
  return z.string().trim().max(maxLength, errorMessage('textTooLong', maxLength));
}

import { DAILY_EMAIL_LIMIT_CODE, EMAIL_LIMIT_CODE } from '@/config/auth';
import type { ErrorKey } from '@/lib/error-message';

// Errors that can come back from any request that sends an email
export function getEmailErrorKey({ code, status }: { code?: string; status: number }): ErrorKey {
  if (code === EMAIL_LIMIT_CODE) return 'tooManyEmails';
  if (code === DAILY_EMAIL_LIMIT_CODE) return 'emailsUsedUp';
  if (code === 'RESET_PASSWORD_DISABLED') return 'emailsOff'; // no Gmail account in env
  return status === 429 ? 'tooManyAttempts' : 'unknown';
}

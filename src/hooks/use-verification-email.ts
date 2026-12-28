import { useState } from 'react';
import { useLocale } from 'next-intl';
import { authClient } from '@/lib/auth/client';

import { AUTH_LINK_PAGES, EMAIL_LIMIT_CODE } from '@/config/auth';
import { addLocale } from '@/i18n/locale-path';
import type { ErrorKey } from '@/lib/error-message';

type Status = 'idle' | 'sending' | 'sent';

// Sends the link that confirms the email of the signed in user
export function useVerificationEmail(email: string) {
  const locale = useLocale();
  const [status, setStatus] = useState<Status>('idle');
  const [errorKey, setErrorKey] = useState<ErrorKey>();

  async function sendLink() {
    setErrorKey(undefined);
    setStatus('sending');

    const { error } = await authClient.sendVerificationEmail({
      email,
      callbackURL: addLocale(AUTH_LINK_PAGES.verifyEmail, locale)
    });
    setStatus(error ? 'idle' : 'sent');
    if (error) setErrorKey(getErrorKey(error));
  }

  return { status, errorKey, sendLink };
}

function getErrorKey({ code, status }: { code?: string; status: number }): ErrorKey {
  if (code === EMAIL_LIMIT_CODE) return 'tooManyEmails';
  return status === 429 ? 'tooManyAttempts' : 'unknown';
}

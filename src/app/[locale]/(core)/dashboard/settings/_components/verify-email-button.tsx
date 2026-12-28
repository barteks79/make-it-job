'use client';

import { useTranslations } from 'next-intl';
import { useErrorMessage } from '@/hooks/use-error-message';
import { useVerificationEmail } from '@/hooks/use-verification-email';

import { Button } from '@/components/ui/button';
import { Spinner } from '@/components/ui/spinner';
import { Check } from 'lucide-react';

export function VerifyEmailButton({ email }: { email: string }) {
  const t = useTranslations();
  const getMessage = useErrorMessage();
  const { status, errorKey, sendLink } = useVerificationEmail(email);

  return (
    <>
      <Button variant="outline" size="sm" disabled={status !== 'idle'} onClick={sendLink}>
        {status === 'sending' ? <Spinner /> : status === 'sent' ? <Check /> : undefined}
        {status === 'idle' ? t('Settings.email.sendLink') : t(`EmailReminder.${status}`)}
      </Button>

      {errorKey ? (
        <p role="alert" className="order-last w-full text-sm text-destructive">
          {getMessage(errorKey)}
        </p>
      ) : undefined}
    </>
  );
}

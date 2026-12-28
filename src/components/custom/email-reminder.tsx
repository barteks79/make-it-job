'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';
import { useErrorMessage } from '@/hooks/use-error-message';
import { useVerificationEmail } from '@/hooks/use-verification-email';
import { authClient } from '@/lib/auth/client';

import { Button } from '@/components/ui/button';
import { Spinner } from '@/components/ui/spinner';
import { Check, MailWarning, X } from 'lucide-react';

const HIDDEN_KEY = 'email-reminder-hidden'; // until the tab is closed

// Under the navigation of a signed in user who hasn't confirmed the email yet
export function EmailReminder() {
  const { data } = authClient.useSession();
  if (!data || data.user.emailVerified) return null;

  return <ReminderBar key={data.user.email} email={data.user.email} />;
}

function ReminderBar({ email }: { email: string }) {
  const t = useTranslations('EmailReminder');
  const getMessage = useErrorMessage();
  const { status, errorKey, sendLink } = useVerificationEmail(email);
  // Rendered only in the browser, because the session is loaded there
  const [isHidden, setIsHidden] = useState(() => sessionStorage.getItem(HIDDEN_KEY) === email);

  if (isHidden) return null;

  function handleHide() {
    sessionStorage.setItem(HIDDEN_KEY, email);
    setIsHidden(true);
  }

  return (
    <section
      aria-label={t('label')}
      className="flex items-center gap-3 shrink-0 px-3 md:px-5 py-2 border-b bg-primary/10 text-sm motion-safe:animate-in motion-safe:fade-in"
    >
      <MailWarning className="hidden size-4 shrink-0 text-primary dark:text-blue-300 sm:block" />

      <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 flex-1 min-w-0">
        <p className="text-pretty">
          {t.rich('text', {
            email,
            strong: chunks => <strong className="font-medium wrap-anywhere">{chunks}</strong>
          })}
        </p>

        <Button variant="outline" size="sm" disabled={status !== 'idle'} onClick={sendLink}>
          {status === 'sending' ? <Spinner /> : status === 'sent' ? <Check /> : undefined}
          {status === 'idle' ? t('send') : t(status)}
        </Button>

        {errorKey ? (
          <p role="alert" className="text-destructive">
            {getMessage(errorKey)}
          </p>
        ) : undefined}
      </div>

      <Button
        variant="ghost"
        size="icon"
        className="size-7.5"
        aria-label={t('hide')}
        onClick={handleHide}
      >
        <X />
      </Button>
    </section>
  );
}

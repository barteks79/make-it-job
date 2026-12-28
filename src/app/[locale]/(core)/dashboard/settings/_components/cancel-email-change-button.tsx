'use client';

import { useTransition } from 'react';
import { useTranslations } from 'next-intl';

import { cancelEmailChange } from '../_actions/cancel-email-change';

import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { Spinner } from '@/components/ui/spinner';

export function CancelEmailChangeButton() {
  const t = useTranslations('Settings');
  const [isPending, startTransition] = useTransition();

  function handleCancel() {
    startTransition(async () => {
      try {
        await cancelEmailChange();
      } catch (error) {
        console.error(error);
        toast.error(t('pendingEmail.cancelError'));
      }
    });
  }

  return (
    <Button variant="outline" size="sm" disabled={isPending} onClick={handleCancel}>
      {isPending ? <Spinner /> : undefined} {t('pendingEmail.cancel')}
    </Button>
  );
}

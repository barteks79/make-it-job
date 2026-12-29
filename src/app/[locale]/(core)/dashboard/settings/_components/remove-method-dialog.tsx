'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';
import { useRouter } from '@/i18n/navigation';
import { authClient } from '@/lib/auth/client';

import { toast } from 'sonner';
import {
  AlertDialog,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger
} from '@/components/ui/alert-dialog';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import { Spinner } from '@/components/ui/spinner';
import { AlertCircleIcon } from 'lucide-react';

import { SOCIAL_PROVIDERS, type SocialProvider } from '@/config/auth';

type RemoveMethodDialogProps = {
  accountId: string; // id of the Better Auth account, not the one given by the provider
  method: SocialProvider | 'password';
};

export function RemoveMethodDialog({ accountId, method }: RemoveMethodDialogProps) {
  const t = useTranslations('Settings');
  const [isOpen, setIsOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [errorCode, setErrorCode] = useState<string | null>(null);
  const router = useRouter();

  const isPassword = method === 'password';
  const kind = isPassword ? 'password' : 'provider';
  const provider = isPassword ? '' : SOCIAL_PROVIDERS[method];

  // Better Auth removes a method only within a day of signing in (session.freshAge)
  const isSessionTooOld = errorCode === 'SESSION_NOT_FRESH';

  function handleOpenChange(open: boolean) {
    setErrorCode(null);
    setIsOpen(open);
  }

  async function handleRemove() {
    setErrorCode(null);
    setIsLoading(true);
    const { error } = await authClient.unlinkAccount({ accountId });
    setIsLoading(false);

    if (error) {
      setErrorCode(error.code ?? 'UNKNOWN');
      return;
    }

    setIsOpen(false);
    toast.success(t(`removeMethod.${kind}.done`, { provider }));
    router.refresh();
  }

  async function handleSignInAgain() {
    setIsLoading(true);
    await authClient.signOut();
    router.push('/sign-in');
    router.refresh(); // clears the visited pages kept in the browser
  }

  return (
    <AlertDialog open={isOpen} onOpenChange={handleOpenChange}>
      <AlertDialogTrigger asChild>
        <Button
          variant="ghost"
          size="sm"
          aria-label={t(`removeMethod.${kind}.title`, { provider })}
        >
          {t(`removeMethod.${kind}.action`)}
        </Button>
      </AlertDialogTrigger>

      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>{t(`removeMethod.${kind}.question`, { provider })}</AlertDialogTitle>
          <AlertDialogDescription>
            {t(`removeMethod.${kind}.text`, { provider })}
          </AlertDialogDescription>
        </AlertDialogHeader>

        {errorCode ? (
          <Alert variant="destructive">
            <AlertCircleIcon />
            <AlertTitle>
              {isSessionTooOld ? t('signInAgain.title') : t('removeMethod.retry')}
            </AlertTitle>
            <AlertDescription>
              {isSessionTooOld ? t('signInAgain.change') : t('removeMethod.error')}
            </AlertDescription>
          </Alert>
        ) : undefined}

        <AlertDialogFooter>
          <AlertDialogCancel disabled={isLoading}>{t('cancel')}</AlertDialogCancel>

          {isSessionTooOld ? (
            <Button disabled={isLoading} onClick={handleSignInAgain}>
              {isLoading ? <Spinner /> : undefined} {t('signInAgain.action')}
            </Button>
          ) : (
            <Button variant="destructive" disabled={isLoading} onClick={handleRemove}>
              {isLoading ? <Spinner /> : undefined}
              {t(`removeMethod.${kind}.action`)}
            </Button>
          )}
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}

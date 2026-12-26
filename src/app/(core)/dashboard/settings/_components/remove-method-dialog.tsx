'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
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
  const [isOpen, setIsOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [errorCode, setErrorCode] = useState<string | null>(null);
  const router = useRouter();

  const isPassword = method === 'password';
  const name = isPassword ? 'password' : SOCIAL_PROVIDERS[method];
  const action = isPassword ? 'Remove' : 'Disconnect';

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
    toast.success(isPassword ? 'Password removed' : `${name} disconnected`);
    router.refresh();
  }

  async function handleSignInAgain() {
    setIsLoading(true);
    await authClient.signOut();
    router.push('/sign-in');
  }

  return (
    <AlertDialog open={isOpen} onOpenChange={handleOpenChange}>
      <AlertDialogTrigger asChild>
        <Button variant="ghost" size="sm" aria-label={`${action} ${name}`}>
          {action}
        </Button>
      </AlertDialogTrigger>

      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>
            {action} {name}?
          </AlertDialogTitle>
          <AlertDialogDescription>
            {isPassword
              ? 'You will no longer be able to sign in with your email and password. You can set a new password later.'
              : `You will no longer be able to sign in with ${name}. You can connect it again later.`}
          </AlertDialogDescription>
        </AlertDialogHeader>

        {errorCode ? (
          <Alert variant="destructive">
            <AlertCircleIcon />
            <AlertTitle>{isSessionTooOld ? 'Sign in again to continue' : 'Try again'}</AlertTitle>
            <AlertDescription>
              {isSessionTooOld
                ? 'You signed in more than a day ago. To protect your account, sign in again before you change this.'
                : 'This sign-in method could not be removed.'}
            </AlertDescription>
          </Alert>
        ) : undefined}

        <AlertDialogFooter>
          <AlertDialogCancel disabled={isLoading}>Cancel</AlertDialogCancel>

          {isSessionTooOld ? (
            <Button disabled={isLoading} onClick={handleSignInAgain}>
              {isLoading ? <Spinner /> : undefined}
              Sign in again
            </Button>
          ) : (
            <Button variant="destructive" disabled={isLoading} onClick={handleRemove}>
              {isLoading ? <Spinner /> : undefined}
              {action}
            </Button>
          )}
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}

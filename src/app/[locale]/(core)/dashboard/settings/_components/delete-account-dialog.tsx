'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';
import { useRouter } from '@/i18n/navigation';
import { useForm, useWatch } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { authClient } from '@/lib/auth/client';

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

import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage
} from '@/components/ui/form';

import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Spinner } from '@/components/ui/spinner';
import { AlertCircleIcon } from 'lucide-react';

import { createDeleteAccountSchema, type TDeleteAccount } from '@/types/delete-account-schema';
import { errorMessage } from '@/lib/error-message';
import { useErrorMessage } from '@/hooks/use-error-message';

type DeleteAccountDialogProps = {
  email: string;
  companyNames: string[]; // companies of the user, deleted together with the account
};

export function DeleteAccountDialog({ email, companyNames }: DeleteAccountDialogProps) {
  const t = useTranslations('Settings');
  const getMessage = useErrorMessage();
  const [isOpen, setIsOpen] = useState(false);
  const [isSigningOut, setIsSigningOut] = useState(false);
  const router = useRouter();

  const schema = createDeleteAccountSchema(email);
  const form = useForm<TDeleteAccount>({
    resolver: zodResolver(schema),
    defaultValues: { email: '' }
  });

  const typedEmail = useWatch({ control: form.control, name: 'email' });
  const isConfirmed = schema.safeParse({ email: typedEmail }).success;

  const { errors, isSubmitting, isSubmitSuccessful } = form.formState;
  const isDeleting = isSubmitting || isSubmitSuccessful; // stays on until the home page loads

  // Better Auth deletes an account only within a day of signing in (session.freshAge)
  const isSessionTooOld = errors.root?.type === 'SESSION_EXPIRED';

  function handleOpenChange(open: boolean) {
    if (isDeleting) return;
    form.reset();
    setIsOpen(open);
  }

  async function onSubmit() {
    const { error } = await authClient.deleteUser();

    if (error) {
      form.setError('root', {
        type: error.code ?? 'UNKNOWN',
        message: error.status === 429 ? errorMessage('tooManyAttempts') : errorMessage('unknown')
      });
      return;
    }

    // A full page load, so that nothing of the deleted account stays in the browser's memory
    window.location.replace('/');
  }

  async function handleSignInAgain() {
    setIsSigningOut(true);
    await authClient.signOut();
    router.push('/sign-in');
    router.refresh(); // clears the visited pages kept in the browser
  }

  return (
    <AlertDialog open={isOpen} onOpenChange={handleOpenChange}>
      <AlertDialogTrigger asChild>
        <Button variant="destructive" size="sm" className="self-start">
          {t('deleteAccount.title')}
        </Button>
      </AlertDialogTrigger>

      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>{t('deleteAccount.question')}</AlertDialogTitle>
          <AlertDialogDescription>{t('deleteAccount.text')}</AlertDialogDescription>
        </AlertDialogHeader>

        <ul className="flex flex-col gap-1.5 pl-5 text-sm list-disc marker:text-muted-foreground">
          <li>{t('deleteAccount.profile')}</li>
          <li>{t('deleteAccount.applications')}</li>
          {companyNames.length ? (
            <li className="wrap-anywhere">
              {t.rich('deleteAccount.companies', {
                names: companyNames.join(', '),
                strong: chunks => <span className="font-medium">{chunks}</span>
              })}
            </li>
          ) : undefined}
        </ul>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="flex flex-col gap-4">
            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="block leading-normal font-normal">
                    {t.rich('deleteAccount.confirm', {
                      email,
                      strong: chunks => (
                        <span className="inline-block max-w-full font-semibold wrap-anywhere select-all">
                          {chunks}
                        </span>
                      )
                    })}
                  </FormLabel>
                  <FormControl>
                    <Input
                      inputMode="email"
                      autoComplete="off"
                      autoCapitalize="none"
                      autoCorrect="off"
                      spellCheck={false}
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            {errors.root ? (
              <Alert variant="destructive">
                <AlertCircleIcon />
                <AlertTitle>
                  {isSessionTooOld ? t('signInAgain.title') : t('deleteAccount.error')}
                </AlertTitle>
                <AlertDescription>
                  {isSessionTooOld ? t('signInAgain.delete') : getMessage(errors.root.message)}
                </AlertDescription>
              </Alert>
            ) : undefined}

            <AlertDialogFooter>
              <AlertDialogCancel disabled={isDeleting || isSigningOut}>
                {t('cancel')}
              </AlertDialogCancel>

              {isSessionTooOld ? (
                <Button type="button" disabled={isSigningOut} onClick={handleSignInAgain}>
                  {isSigningOut ? <Spinner /> : undefined} {t('signInAgain.action')}
                </Button>
              ) : (
                <Button type="submit" variant="destructive" disabled={!isConfirmed || isDeleting}>
                  {isDeleting ? <Spinner /> : undefined} {t('deleteAccount.title')}
                </Button>
              )}
            </AlertDialogFooter>
          </form>
        </Form>
      </AlertDialogContent>
    </AlertDialog>
  );
}

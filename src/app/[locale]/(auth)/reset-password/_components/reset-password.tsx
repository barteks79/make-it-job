'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { authClient } from '@/lib/auth/client';

import { Link } from '@/i18n/navigation';
import { Button } from '@/components/ui/button';
import {
  Form,
  FormField,
  FormItem,
  FormLabel,
  FormControl,
  FormMessage
} from '@/components/ui/form';
import { AuthScreen } from '../../_components/auth-screen';
import { PasswordInput } from '../../_components/password-input';
import { SubmitButton } from '../../_components/submit-button';

import { PASSWORD_LENGTH } from '@/config/auth';
import { setupPasswordSchema, type TSetupPassword } from '@/types/setup-password-schema';
import type { ErrorKey } from '@/lib/error-message';

type Status = 'ready' | 'done' | 'expired';

export function ResetPassword({ token }: { token: string | null }) {
  const t = useTranslations('Auth');
  const [status, setStatus] = useState<Status>(token ? 'ready' : 'expired');

  if (status === 'done') {
    return (
      <AuthScreen title={t('resetPassword.doneTitle')} description={t('resetPassword.doneText')}>
        <Button asChild size="lg">
          <Link href="/sign-in">{t('resetPassword.signIn')}</Link>
        </Button>
      </AuthScreen>
    );
  }

  if (!token || status === 'expired') {
    return (
      <AuthScreen
        title={t('resetPassword.expiredTitle')}
        description={t('resetPassword.expiredText')}
        switchPage={{ label: t('resetPassword.backToSignIn'), href: '/sign-in' }}
      >
        <Button asChild size="lg">
          <Link href="/forgot-password">{t('resetPassword.newLink')}</Link>
        </Button>
      </AuthScreen>
    );
  }

  return (
    <AuthScreen title={t('resetPassword.title')} description={t('resetPassword.text')}>
      <ResetPasswordForm token={token} onStatusChange={setStatus} />
    </AuthScreen>
  );
}

type ResetPasswordFormProps = { token: string; onStatusChange: (status: Status) => void };

function ResetPasswordForm({ token, onStatusChange }: ResetPasswordFormProps) {
  const t = useTranslations('Auth');

  const form = useForm<TSetupPassword>({
    resolver: zodResolver(setupPasswordSchema),
    defaultValues: { password: '', confirmPassword: '' }
  });

  const onSubmit = async ({ password }: TSetupPassword) => {
    const { error } = await authClient.resetPassword({ newPassword: password, token });

    if (!error) {
      // All sessions are gone, but this browser would remember its own for a few more minutes
      await authClient.signOut();
      return onStatusChange('done');
    }

    if (error.code === 'INVALID_TOKEN') return onStatusChange('expired');

    form.setError('root', {
      message: (error.status === 429 ? 'tooManyAttempts' : 'unknownAuth') satisfies ErrorKey
    });
  };

  return (
    <Form {...form}>
      <form noValidate onSubmit={form.handleSubmit(onSubmit)} className="flex flex-col gap-5">
        <FormField
          control={form.control}
          name="password"
          render={({ field }) => (
            <FormItem>
              <FormLabel>{t('resetPassword.newPassword')}</FormLabel>
              <FormControl>
                <PasswordInput
                  autoComplete="new-password"
                  placeholder={t('signUp.passwordPlaceholder', { min: PASSWORD_LENGTH.min })}
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="confirmPassword"
          render={({ field }) => (
            <FormItem>
              <FormLabel>{t('signUp.confirmPassword')}</FormLabel>
              <FormControl>
                <PasswordInput
                  autoComplete="new-password"
                  placeholder={t('signUp.confirmPlaceholder')}
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <SubmitButton label={t('resetPassword.submit')} pendingLabel={t('resetPassword.pending')} />
      </form>
    </Form>
  );
}

'use client';

import { useState } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { authClient } from '@/lib/auth/client';

import { Button } from '@/components/ui/button';
import {
  Form,
  FormField,
  FormItem,
  FormLabel,
  FormControl,
  FormMessage
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { AuthScreen } from '../../_components/auth-screen';
import { SubmitButton } from '../../_components/submit-button';

import { AUTH_LINK_PAGES } from '@/config/auth';
import { addLocale } from '@/i18n/locale-path';
import { forgotPasswordSchema, type TForgotPassword } from '@/types/forgot-password-schema';
import type { ErrorKey } from '@/lib/error-message';

export function ForgotPassword() {
  const t = useTranslations('Auth');
  const [sentTo, setSentTo] = useState<string>();

  const backToSignIn = { label: t('resetPassword.backToSignIn'), href: '/sign-in' };

  if (sentTo) {
    return (
      <AuthScreen
        title={t('resetPassword.sentTitle')}
        description={t.rich('resetPassword.sentText', {
          email: sentTo,
          strong: chunks => (
            <strong className="font-medium text-foreground wrap-anywhere">{chunks}</strong>
          )
        })}
        switchPage={backToSignIn}
      >
        <div className="flex flex-col items-start gap-5">
          <p className="text-sm text-muted-foreground text-pretty">{t('resetPassword.sentHelp')}</p>
          <Button variant="outline" size="lg" onClick={() => setSentTo(undefined)}>
            {t('resetPassword.otherEmail')}
          </Button>
        </div>
      </AuthScreen>
    );
  }

  return (
    <AuthScreen
      title={t('resetPassword.requestTitle')}
      description={t('resetPassword.requestText')}
      switchPage={backToSignIn}
    >
      <ForgotPasswordForm onSent={setSentTo} />
    </AuthScreen>
  );
}

function ForgotPasswordForm({ onSent }: { onSent: (email: string) => void }) {
  const t = useTranslations('Auth');
  const locale = useLocale();

  const form = useForm<TForgotPassword>({
    resolver: zodResolver(forgotPasswordSchema),
    defaultValues: { email: '' }
  });

  const onSubmit = async ({ email }: TForgotPassword) => {
    // Succeeds also when there is no such account, so nobody can check who has one
    const { error } = await authClient.requestPasswordReset({
      email,
      redirectTo: addLocale(AUTH_LINK_PAGES.resetPassword, locale)
    });
    if (!error) return onSent(email);

    form.setError('root', { message: getErrorKey(error) });
  };

  return (
    <Form {...form}>
      <form noValidate onSubmit={form.handleSubmit(onSubmit)} className="flex flex-col gap-5">
        <FormField
          control={form.control}
          name="email"
          render={({ field }) => (
            <FormItem>
              <FormLabel>{t('email')}</FormLabel>
              <FormControl>
                <Input
                  className="h-10"
                  type="email"
                  autoComplete="email"
                  placeholder={t('emailPlaceholder')}
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <SubmitButton label={t('resetPassword.send')} pendingLabel={t('resetPassword.sending')} />
      </form>
    </Form>
  );
}

function getErrorKey({ code, status }: { code?: string; status: number }): ErrorKey {
  if (code === 'RESET_PASSWORD_DISABLED') return 'emailsOff'; // no Gmail account in env
  return status === 429 ? 'tooManyAttempts' : 'unknownAuth';
}

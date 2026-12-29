'use client';

import { useEffect } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import { useRouter } from '@/i18n/navigation';
import { useForm } from 'react-hook-form';
import { authClient } from '@/lib/auth/client';

import { zodResolver } from '@hookform/resolvers/zod';
import { SignUpSchema } from '@/types/sign-up-schema';
import { z } from 'zod';
import type { ErrorKey } from '@/lib/error-message';

import { Input } from '@/components/ui/input';
import {
  Form,
  FormField,
  FormItem,
  FormLabel,
  FormControl,
  FormMessage
} from '@/components/ui/form';

import { AUTH_LINK_PAGES, COMPLETE_PROFILE_URL, PASSWORD_LENGTH } from '@/config/auth';
import { PROFILE_LIMITS } from '@/config/profile';
import { addLocale } from '@/i18n/locale-path';
import { PasswordInput } from '../../_components/password-input';
import { SubmitButton } from '../../_components/submit-button';

export function SignUpForm() {
  const t = useTranslations('Auth');
  const locale = useLocale();
  const router = useRouter();

  const form = useForm({
    resolver: zodResolver(SignUpSchema),
    defaultValues: {
      email: '',
      password: '',
      confirmPassword: ''
    }
  });

  // Next.js keeps the page mounted but hidden after leaving it, so without this the password
  // and the finished submit would still be here after going back
  useEffect(() => () => form.reset(), [form]);

  const onSubmit = async (data: z.infer<typeof SignUpSchema>) => {
    await authClient.signUp.email(
      {
        email: data.email,
        password: data.password,
        name: createUsername(data.email),
        callbackURL: addLocale(AUTH_LINK_PAGES.verifyEmail, locale) // for the link in the email
      },
      {
        onSuccess: () => {
          router.push(COMPLETE_PROFILE_URL);
          router.refresh(); // clears the pages visited before signing up, kept in the browser
        },
        onError: ({ error }) => {
          if (error.status === 422) {
            form.setError('email', { message: 'emailInUse' satisfies ErrorKey });
            return;
          }

          console.error(error);
          form.setError('root', { message: 'unknownAuth' satisfies ErrorKey });
        }
      }
    );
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

        <FormField
          control={form.control}
          name="password"
          render={({ field }) => (
            <FormItem>
              <FormLabel>{t('password')}</FormLabel>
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

        <SubmitButton label={t('signUp.submit')} pendingLabel={t('signUp.pending')} />
      </form>
    </Form>
  );
}

// The account needs a username before the user is asked for one on the next page
function createUsername(email: string) {
  return email.split('@')[0].slice(0, PROFILE_LIMITS.username);
}

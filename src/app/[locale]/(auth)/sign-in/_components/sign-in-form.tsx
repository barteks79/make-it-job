'use client';

import { useTranslations } from 'next-intl';
import { useSignInOptions } from '@/store/sign-in-options';
import { useForm } from 'react-hook-form';
import { authClient } from '@/lib/auth/client';

import { zodResolver } from '@hookform/resolvers/zod';
import { SignInSchema } from '@/types/sign-in-schema';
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

import { PasswordInput } from '../../_components/password-input';
import { SubmitButton } from '../../_components/submit-button';
import { AuthOptions } from './auth-options';

export function SignInForm() {
  const t = useTranslations('Auth');
  const { rememberMe } = useSignInOptions();

  const form = useForm<z.infer<typeof SignInSchema>>({
    resolver: zodResolver(SignInSchema),
    defaultValues: {
      email: '',
      password: ''
    }
  });

  const onSubmit = async (data: z.infer<typeof SignInSchema>) => {
    await authClient.signIn.email(
      { ...data, callbackURL: '/dashboard/profile', rememberMe },
      {
        onError: ({ error }) => {
          if (error.status === 401) {
            form.resetField('password');
            form.setError('password', { message: 'invalidCredentials' satisfies ErrorKey });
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
                  autoComplete="current-password"
                  placeholder={t('passwordPlaceholder')}
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <AuthOptions />
        <SubmitButton label={t('signIn.submit')} pendingLabel={t('signIn.pending')} />
      </form>
    </Form>
  );
}

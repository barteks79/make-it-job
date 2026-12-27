'use client';

import { useSignInOptions } from '@/store/sign-in-options';
import { useForm } from 'react-hook-form';
import { authClient } from '@/lib/auth/client';

import { zodResolver } from '@hookform/resolvers/zod';
import { SignInSchema } from '@/types/sign-in-schema';
import { z } from 'zod';

import { Input } from '@/components/ui/input';
import {
  Form,
  FormField,
  FormItem,
  FormLabel,
  FormControl,
  FormMessage
} from '@/components/ui/form';

import { UNKNOWN_AUTH_ERROR } from '@/config/auth';
import { PasswordInput } from '../../_components/password-input';
import { SubmitButton } from '../../_components/submit-button';
import { AuthOptions } from './auth-options';

export function SignInForm() {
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
            form.setError('password', { message: 'Invalid email or password.' });
            return;
          }

          console.error(error);
          form.setError('root', { message: UNKNOWN_AUTH_ERROR });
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
              <FormLabel>Email</FormLabel>
              <FormControl>
                <Input
                  className="h-10"
                  type="email"
                  autoComplete="email"
                  placeholder="you@example.com"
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
              <FormLabel>Password</FormLabel>
              <FormControl>
                <PasswordInput
                  autoComplete="current-password"
                  placeholder="Enter your password"
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <AuthOptions />
        <SubmitButton label="Sign in" pendingLabel="Signing in..." />
      </form>
    </Form>
  );
}

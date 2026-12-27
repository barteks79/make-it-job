'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { authClient } from '@/lib/auth/client';

import { zodResolver } from '@hookform/resolvers/zod';
import { SignUpSchema } from '@/types/sign-up-schema';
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

import { COMPLETE_PROFILE_URL, PASSWORD_LENGTH, UNKNOWN_AUTH_ERROR } from '@/config/auth';
import { PROFILE_LIMITS } from '@/config/profile';
import { PasswordInput } from '../../_components/password-input';
import { SubmitButton } from '../../_components/submit-button';

export function SignUpForm() {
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
        callbackURL: COMPLETE_PROFILE_URL
      },
      {
        onSuccess: () => {
          router.push(COMPLETE_PROFILE_URL);
        },
        onError: ({ error }) => {
          if (error.status === 422) {
            form.setError('email', { message: 'Email already in use.' });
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
                  autoComplete="new-password"
                  placeholder={`At least ${PASSWORD_LENGTH.min} characters`}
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
              <FormLabel>Confirm password</FormLabel>
              <FormControl>
                <PasswordInput
                  autoComplete="new-password"
                  placeholder="Repeat the password"
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <SubmitButton label="Create account" pendingLabel="Creating account..." />
      </form>
    </Form>
  );
}

// The account needs a username before the user is asked for one on the next page
function createUsername(email: string) {
  return email.split('@')[0].slice(0, PROFILE_LIMITS.username);
}

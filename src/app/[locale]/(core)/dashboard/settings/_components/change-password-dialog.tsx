'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { authClient } from '@/lib/auth/client';

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogClose
} from '@/components/ui/dialog';

import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage
} from '@/components/ui/form';

import { toast } from 'sonner';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Spinner } from '@/components/ui/spinner';
import { AlertCircleIcon } from 'lucide-react';

import { changePasswordSchema, type TChangePassword } from '@/types/change-password-schema';
import { errorMessage } from '@/lib/error-message';
import { useErrorMessage } from '@/hooks/use-error-message';

export function ChangePasswordDialog({ children }: React.PropsWithChildren) {
  const t = useTranslations('Settings');
  const getMessage = useErrorMessage();
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const form = useForm<TChangePassword>({
    resolver: zodResolver(changePasswordSchema),
    defaultValues: {
      currentPassword: '',
      newPassword: '',
      confirmNewPassword: ''
    }
  });

  const onSubmit = async ({ currentPassword, newPassword }: TChangePassword) => {
    let retryAfter: string | null = null;

    const { error } = await authClient.changePassword({
      currentPassword,
      newPassword,
      revokeOtherSessions: true,
      fetchOptions: {
        onError: ({ response }) => {
          retryAfter = response.headers.get('X-Retry-After');
        }
      }
    });

    if (!error) {
      handleOpenChange(false);
      toast.success(t('changePassword.done'));
      return;
    }

    if (error.code === 'INVALID_PASSWORD') {
      form.setError('currentPassword', { message: errorMessage('wrongPassword') });
      return;
    }

    form.setError('root', {
      message:
        error.status === 429
          ? errorMessage('tooManyAttemptsFor', Number(retryAfter ?? 60))
          : errorMessage('unknown')
    });
  };

  const handleOpenChange = (open: boolean) => {
    form.reset();
    setIsDialogOpen(open);
  };

  return (
    <Dialog open={isDialogOpen} onOpenChange={handleOpenChange}>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent>
        <DialogHeader className="gap-1.5">
          <DialogTitle>{t('changePassword.title')}</DialogTitle>
          <DialogDescription>{t('changePassword.text')}</DialogDescription>
        </DialogHeader>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <FormField
              control={form.control}
              name="currentPassword"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>{t('changePassword.current')}</FormLabel>
                  <FormControl>
                    <Input type="password" autoComplete="current-password" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="newPassword"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>{t('changePassword.new')}</FormLabel>
                  <FormControl>
                    <Input type="password" autoComplete="new-password" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="confirmNewPassword"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>{t('changePassword.confirm')}</FormLabel>
                  <FormControl>
                    <Input type="password" autoComplete="new-password" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            {form.formState.errors.root ? (
              <Alert variant="destructive">
                <AlertCircleIcon />
                <AlertTitle>{t('changePassword.error')}</AlertTitle>
                <AlertDescription>
                  {getMessage(form.formState.errors.root.message)}
                </AlertDescription>
              </Alert>
            ) : undefined}

            <DialogFooter>
              <DialogClose asChild>
                <Button type="button" variant="outline">
                  {t('cancel')}
                </Button>
              </DialogClose>

              <Button disabled={form.formState.isSubmitting} type="submit">
                {form.formState.isSubmitting ? (
                  <>
                    <Spinner />
                    {t('changePassword.pending')}
                  </>
                ) : (
                  t('changePassword.title')
                )}
              </Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}

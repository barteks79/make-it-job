'use client';

import { useState } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import { useRouter } from '@/i18n/navigation';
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

import { AUTH_LINK_PAGES, EMAIL_LIMIT_CODE } from '@/config/auth';
import { addLocale } from '@/i18n/locale-path';
import { createChangeEmailSchema, type TChangeEmail } from '@/types/change-email-schema';
import { errorMessage } from '@/lib/error-message';
import { useErrorMessage } from '@/hooks/use-error-message';

type ChangeEmailDialogProps = React.PropsWithChildren<{ email: string; isVerified: boolean }>;

export function ChangeEmailDialog({ email, isVerified, children }: ChangeEmailDialogProps) {
  const t = useTranslations('Settings');
  const getMessage = useErrorMessage();
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const { refetch } = authClient.useSession();
  const locale = useLocale();
  const router = useRouter();

  const form = useForm<TChangeEmail>({
    resolver: zodResolver(createChangeEmailSchema(email)),
    defaultValues: { newEmail: '' }
  });

  const onSubmit = async ({ newEmail }: TChangeEmail) => {
    const { error } = await authClient.changeEmail({
      newEmail,
      callbackURL: addLocale(
        isVerified ? AUTH_LINK_PAGES.approveChange : AUTH_LINK_PAGES.verifyEmail,
        locale
      )
    });

    if (error) {
      form.setError('root', { message: getErrorText(error) });
      return;
    }

    // A verified email changes only after opening the links
    if (isVerified) {
      handleOpenChange(false);
      toast.success(t('changeEmail.approveTitle'), {
        description: t('changeEmail.approveText', { email }),
        duration: 10_000
      });
      return;
    }

    // Better Auth doesn't say when the address belongs to another account, it just stays the same
    const { data } = await authClient.getSession({ query: { disableCookieCache: true } });
    if (data?.user.email !== newEmail.toLowerCase()) {
      form.setError('newEmail', { message: errorMessage('emailInUse') });
      return;
    }

    handleOpenChange(false);
    toast.success(t('changeEmail.done'), {
      description: t('changeEmail.doneText', { email: newEmail })
    });
    void refetch();
    router.refresh();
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
          <DialogTitle>{t('changeEmail.title')}</DialogTitle>
          <DialogDescription className="wrap-anywhere">
            {isVerified
              ? t('changeEmail.verifiedText', { email })
              : t('changeEmail.unverifiedText')}
          </DialogDescription>
        </DialogHeader>

        <Form {...form}>
          <form noValidate onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <FormField
              control={form.control}
              name="newEmail"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>{t('changeEmail.new')}</FormLabel>
                  <FormControl>
                    <Input type="email" autoComplete="email" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            {form.formState.errors.root ? (
              <Alert variant="destructive">
                <AlertCircleIcon />
                <AlertTitle>{t('changeEmail.error')}</AlertTitle>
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
                    {t('changeEmail.pending')}
                  </>
                ) : (
                  t('changeEmail.submit')
                )}
              </Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}

function getErrorText({ code, status }: { code?: string; status: number }) {
  if (code === EMAIL_LIMIT_CODE) return errorMessage('tooManyEmails');
  return errorMessage(status === 429 ? 'tooManyAttempts' : 'unknown');
}

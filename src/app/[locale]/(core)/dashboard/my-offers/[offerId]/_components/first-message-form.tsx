'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';

import { sendFirstMessage } from '../_actions/send-message';
import { unstable_rethrow } from 'next/navigation';
import { useTranslations } from 'next-intl';

import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage
} from '@/components/ui/form';

import { SendHorizontalIcon } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Spinner } from '@/components/ui/spinner';
import { Textarea } from '@/components/ui/textarea';

import { MessageAllowance } from '../../../inbox/_components/message-allowance';
import { MESSAGE_TEMPLATES, type MessageTemplate } from '@/config/hiring';
import { firstMessageSchema, type TFirstMessage } from '@/types/first-message-schema';
import { errorMessage } from '@/lib/error-message';
import { useErrorMessage } from '@/hooks/use-error-message';

type FirstMessageFormProps = {
  applicationId: string;
  candidateName: string;
  position: string;
  companyName: string;
};

export function FirstMessageForm({
  applicationId,
  candidateName,
  position,
  companyName
}: FirstMessageFormProps) {
  const t = useTranslations('MyOffers');
  const getMessage = useErrorMessage();
  const form = useForm<TFirstMessage>({
    resolver: zodResolver(firstMessageSchema),
    defaultValues: { subject: '', body: '' }
  });

  const { errors, isSubmitting } = form.formState;

  function fillTemplate(template: MessageTemplate) {
    form.reset({
      subject: t(`templates.${template}.subject`),
      body: t(`templates.${template}.body`, { name: candidateName, position, company: companyName })
    });
  }

  async function onSubmit(values: TFirstMessage) {
    try {
      // The conversation takes the place of this form when the message is saved
      const { error } = await sendFirstMessage(applicationId, values);
      if (error) form.setError('root', { message: error });
    } catch (error) {
      unstable_rethrow(error);
      form.setError('root', { message: errorMessage('messageNotSent') });
    }
  }

  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit(onSubmit)}
        noValidate
        className="flex flex-col flex-1 gap-4 min-h-0 px-4 @2xl:px-6 py-5 overflow-y-auto scrollbar-thin"
      >
        <div className="flex flex-wrap items-center gap-2">
          <p className="mr-1 text-sm text-muted-foreground">{t('message.templates')}</p>
          {MESSAGE_TEMPLATES.map(template => (
            <Button
              key={template}
              type="button"
              variant="outline"
              size="sm"
              disabled={isSubmitting}
              onClick={() => fillTemplate(template)}
              className="cursor-pointer"
            >
              {t(`templates.${template}.label`)}
            </Button>
          ))}
        </div>

        <FormField
          control={form.control}
          name="subject"
          render={({ field }) => (
            <FormItem>
              <FormLabel>{t('message.subject')}</FormLabel>
              <FormControl>
                <Input
                  className="md:text-sm"
                  placeholder={t('message.subjectPlaceholder')}
                  readOnly={isSubmitting}
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="body"
          render={({ field }) => (
            <FormItem className="flex flex-col flex-1">
              <FormLabel>{t('message.body')}</FormLabel>
              <FormControl>
                <Textarea
                  className="flex-1 min-h-44 resize-none scrollbar-thin"
                  placeholder={t('message.bodyPlaceholder', { name: candidateName })}
                  readOnly={isSubmitting}
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <MessageAllowance used={0} recipient={candidateName} />

        <div className="flex justify-between items-center gap-4">
          {errors.root ? (
            <p role="alert" className="text-sm text-destructive">
              {getMessage(errors.root.message)}
            </p>
          ) : (
            <p className="text-sm text-muted-foreground text-pretty">
              {t('message.hint', { name: candidateName })}
            </p>
          )}

          <Button type="submit" size="sm" disabled={isSubmitting} className="cursor-pointer">
            {isSubmitting ? <Spinner /> : <SendHorizontalIcon className="size-3.5" />}
            {isSubmitting ? t('message.pending') : t('message.submit')}
          </Button>
        </div>
      </form>
    </Form>
  );
}

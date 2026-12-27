'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';

import { sendFirstMessage } from '../_actions/send-message';
import { unstable_rethrow } from 'next/navigation';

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

import { MESSAGE_TEMPLATES, type MessageTemplate } from '@/config/hiring';
import { firstMessageSchema, type TFirstMessage } from '@/types/first-message-schema';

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
  const form = useForm<TFirstMessage>({
    resolver: zodResolver(firstMessageSchema),
    defaultValues: { subject: '', body: '' }
  });

  const { errors, isSubmitting } = form.formState;

  function fillTemplate({ subject, body }: MessageTemplate) {
    form.reset({
      subject,
      body: body
        .replaceAll('{name}', () => candidateName)
        .replaceAll('{position}', () => position)
        .replaceAll('{company}', () => companyName)
    });
  }

  async function onSubmit(values: TFirstMessage) {
    try {
      // The conversation takes the place of this form when the message is saved
      const { error } = await sendFirstMessage(applicationId, values);
      if (error) form.setError('root', { message: error });
    } catch (error) {
      unstable_rethrow(error);
      form.setError('root', { message: 'Your message was not sent. Please try again.' });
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
          <p className="mr-1 text-sm text-muted-foreground">Start with a template:</p>
          {MESSAGE_TEMPLATES.map(template => (
            <Button
              key={template.label}
              type="button"
              variant="outline"
              size="sm"
              disabled={isSubmitting}
              onClick={() => fillTemplate(template)}
              className="cursor-pointer"
            >
              {template.label}
            </Button>
          ))}
        </div>

        <FormField
          control={form.control}
          name="subject"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Subject</FormLabel>
              <FormControl>
                <Input
                  className="md:text-sm"
                  placeholder="Your application"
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
              <FormLabel>Message</FormLabel>
              <FormControl>
                <Textarea
                  className="flex-1 min-h-44 resize-none scrollbar-thin"
                  placeholder={`Write to ${candidateName}...`}
                  readOnly={isSubmitting}
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <div className="flex justify-between items-center gap-4">
          {errors.root ? (
            <p role="alert" className="text-sm text-destructive">
              {errors.root.message}
            </p>
          ) : (
            <p className="text-sm text-muted-foreground text-pretty">
              {candidateName} will find it in the Inbox and can reply.
            </p>
          )}

          <Button type="submit" size="sm" disabled={isSubmitting} className="cursor-pointer">
            {isSubmitting ? <Spinner /> : <SendHorizontalIcon className="size-3.5" />}
            {isSubmitting ? 'Sending...' : 'Send'}
          </Button>
        </div>
      </form>
    </Form>
  );
}

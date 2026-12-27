'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';

import { sendReply } from '../_actions/send-reply';
import { unstable_rethrow } from 'next/navigation';

import { SendHorizontalIcon } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Spinner } from '@/components/ui/spinner';
import { Textarea } from '@/components/ui/textarea';

import { replySchema, type TReply } from '@/types/reply-schema';

type ReplyFormProps = { conversationId: string; companyName: string };

export function ReplyForm({ conversationId, companyName }: ReplyFormProps) {
  const form = useForm<TReply>({
    resolver: zodResolver(replySchema),
    defaultValues: { body: '' }
  });

  const { errors, isSubmitting } = form.formState;
  const errorMessage = errors.body?.message ?? errors.root?.message;
  const label = `Reply to ${companyName}`;

  async function onSubmit(values: TReply) {
    try {
      const { error } = await sendReply(conversationId, values);
      if (error) return form.setError('root', { message: error });

      form.reset();
    } catch (error) {
      unstable_rethrow(error);
      // No connection. The text stays in the field
      form.setError('root', { message: 'Your message was not sent. Please try again.' });
    }
  }

  function handleKeyDown(event: React.KeyboardEvent<HTMLTextAreaElement>) {
    if (event.key !== 'Enter' || !(event.metaKey || event.ctrlKey)) return;

    event.preventDefault();
    event.currentTarget.form?.requestSubmit();
  }

  return (
    <form
      onSubmit={form.handleSubmit(onSubmit)}
      className="flex flex-col gap-2 shrink-0 p-3 @2xl:px-6 @2xl:py-4 border-t"
    >
      <Textarea
        {...form.register('body')}
        aria-label={label}
        aria-invalid={Boolean(errorMessage)}
        aria-describedby={errorMessage ? 'reply-error' : undefined}
        placeholder={`${label}...`}
        readOnly={isSubmitting}
        onKeyDown={handleKeyDown}
        className="min-h-20 max-h-52 resize-none scrollbar-thin"
      />

      <div className="flex justify-end items-center gap-3">
        {errorMessage ? (
          <p id="reply-error" role="alert" className="flex-1 text-sm text-destructive">
            {errorMessage}
          </p>
        ) : undefined}

        <Button type="submit" size="sm" disabled={isSubmitting} className="cursor-pointer">
          {isSubmitting ? <Spinner /> : <SendHorizontalIcon className="size-3.5" />}
          {isSubmitting ? 'Sending...' : 'Send'}
        </Button>
      </div>
    </form>
  );
}

'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';

import { unstable_rethrow } from 'next/navigation';
import { useTranslations } from 'next-intl';

import { SendHorizontalIcon } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Spinner } from '@/components/ui/spinner';
import { Textarea } from '@/components/ui/textarea';

import { MessageAllowance } from './message-allowance';

import { MAX_UNANSWERED_MESSAGES } from '@/config/inbox';
import { replySchema, type TReply } from '@/types/reply-schema';
import { errorMessage } from '@/lib/error-message';
import { useErrorMessage } from '@/hooks/use-error-message';

type ReplyFormProps = {
  recipient: string;
  unansweredCount: number; // messages in a row of the person who writes
  sendReply: (values: TReply) => Promise<{ error?: string }>;
};

export function ReplyForm({ recipient, unansweredCount, sendReply }: ReplyFormProps) {
  const t = useTranslations('Inbox');
  const getMessage = useErrorMessage();
  const form = useForm<TReply>({
    resolver: zodResolver(replySchema),
    defaultValues: { body: '' }
  });

  const { errors, isSubmitting } = form.formState;
  const error = errors.body?.message ?? errors.root?.message;
  const label = t('reply.placeholder', { name: recipient });

  async function onSubmit(values: TReply) {
    try {
      const { error } = await sendReply(values);
      if (error) return form.setError('root', { message: error });

      form.reset();
    } catch (error) {
      unstable_rethrow(error);
      // No connection. The text stays in the field
      form.setError('root', { message: errorMessage('messageNotSent') });
    }
  }

  function handleKeyDown(event: React.KeyboardEvent<HTMLTextAreaElement>) {
    if (event.key !== 'Enter' || !(event.metaKey || event.ctrlKey)) return;

    event.preventDefault();
    event.currentTarget.form?.requestSubmit();
  }

  if (unansweredCount >= MAX_UNANSWERED_MESSAGES)
    return (
      <div className="shrink-0 px-3 @2xl:px-6 py-4 border-t">
        <MessageAllowance used={unansweredCount} recipient={recipient} />
      </div>
    );

  return (
    <form
      onSubmit={form.handleSubmit(onSubmit)}
      className="flex flex-col gap-2 shrink-0 p-3 @2xl:px-6 @2xl:py-4 border-t"
    >
      <Textarea
        {...form.register('body')}
        aria-label={label}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? 'reply-error' : undefined}
        placeholder={`${label}...`}
        readOnly={isSubmitting}
        onKeyDown={handleKeyDown}
        className="min-h-20 max-h-52 resize-none scrollbar-thin"
      />

      {error ? (
        <p id="reply-error" role="alert" className="text-sm text-destructive">
          {getMessage(error)}
        </p>
      ) : undefined}

      <div className="flex items-center gap-3">
        <MessageAllowance used={unansweredCount} recipient={recipient} className="flex-1" />

        <Button type="submit" size="sm" disabled={isSubmitting} className="cursor-pointer">
          {isSubmitting ? <Spinner /> : <SendHorizontalIcon className="size-3.5" />}
          {isSubmitting ? t('reply.pending') : t('reply.submit')}
        </Button>
      </div>
    </form>
  );
}

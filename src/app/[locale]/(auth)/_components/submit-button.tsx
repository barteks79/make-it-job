'use client';

import { useTranslations } from 'next-intl';
import { useErrorMessage } from '@/hooks/use-error-message';
import { useFormState } from 'react-hook-form';

import { Button } from '@/components/ui/button';
import { Spinner } from '@/components/ui/spinner';

type SubmitButtonProps = { label: string; pendingLabel: string };

// Also shows the errors that don't belong to a single field
export function SubmitButton({ label, pendingLabel }: SubmitButtonProps) {
  const getMessage = useErrorMessage();
  const t = useTranslations('Auth');
  const { errors, isSubmitting, isSubmitSuccessful } = useFormState();
  const isPending = isSubmitting || isSubmitSuccessful;

  return (
    <div className="flex flex-col gap-2">
      <Button type="submit" size="lg" disabled={isSubmitting}>
        {isPending ? <Spinner /> : undefined}
        {isSubmitting ? pendingLabel : isSubmitSuccessful ? t('redirecting') : label}
      </Button>

      {errors.root ? (
        <p role="alert" className="text-sm text-destructive">
          {getMessage(errors.root.message)}
        </p>
      ) : undefined}
    </div>
  );
}

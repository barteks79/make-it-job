'use client';

import { useTransition } from 'react';
import { useTranslations } from 'next-intl';

import { Link } from '@/i18n/navigation';

import { Button } from '@/components/ui/button';
import { Spinner } from '@/components/ui/spinner';
import { RotateCwIcon } from 'lucide-react';
import { StatusScreen } from './status-screen';

import { getErrorDigest } from '@/lib/error-digest';

export type ErrorScreenProps = { error: unknown; retry: () => void };

// Shown by the error.tsx files in place of a page that failed
export function ErrorScreen({ error, retry }: ErrorScreenProps) {
  const t = useTranslations('Error');
  const [isRetrying, startRetrying] = useTransition();
  const digest = getErrorDigest(error);

  return (
    <StatusScreen digits={[5, 0, 0]} title={t('title')} text={t('text')}>
      <Button size="lg" disabled={isRetrying} onClick={() => startRetrying(() => retry())}>
        {isRetrying ? <Spinner /> : <RotateCwIcon />}
        {t('retry')}
      </Button>
      <Button asChild size="lg" variant="outline">
        <Link href="/">{t('home')}</Link>
      </Button>
      {digest ? (
        <p className="w-full pt-2 text-xs text-muted-foreground">{t('code', { digest })}</p>
      ) : undefined}
    </StatusScreen>
  );
}

'use client';

import { useTranslations } from 'next-intl';
import useOptimisticFilter from '@/hooks/use-optimistic-filter';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

// On screens with the details panel the button covers the whole row or card
export function DetailsButton({ postId, className }: { postId: string; className?: string }) {
  const t = useTranslations('Offers');
  const [selectedJobId, setOptimisticJobId] = useOptimisticFilter<string>('job', '');

  return (
    <Button
      aria-current={selectedJobId === postId}
      onClick={() => setOptimisticJobId(postId)}
      className={cn('flex-1 cursor-pointer xl:after:absolute xl:after:inset-0', className)}
      variant="outline"
      size="sm"
    >
      {t('details.open')}
    </Button>
  );
}

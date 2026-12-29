'use client';

import { useTranslations } from 'next-intl';
import { useSelectedOffer } from '@/store/selected-offer-context';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

// On screens with the details panel the button covers the whole row or card
export function DetailsButton({ postId, className }: { postId: string; className?: string }) {
  const t = useTranslations('Offers');
  const { selectedId, selectOffer } = useSelectedOffer();

  return (
    <Button
      aria-current={selectedId === postId}
      onClick={() => selectOffer(postId)}
      className={cn('flex-1 cursor-pointer xl:after:absolute xl:after:inset-0', className)}
      variant="outline"
      size="sm"
    >
      {t('details.open')}
    </Button>
  );
}

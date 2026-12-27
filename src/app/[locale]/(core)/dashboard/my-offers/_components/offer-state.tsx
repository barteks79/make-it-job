import { useTranslations } from 'next-intl';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';

export function OfferState({ isClosed }: { isClosed: boolean }) {
  const t = useTranslations('MyOffers');

  return (
    <Badge
      variant="outline"
      className={cn(
        isClosed
          ? 'text-muted-foreground bg-secondary'
          : 'border-emerald-600/20 bg-emerald-500/10 text-emerald-800 dark:border-emerald-400/25 dark:text-emerald-200'
      )}
    >
      {isClosed ? t('states.closed') : t('states.open')}
    </Badge>
  );
}

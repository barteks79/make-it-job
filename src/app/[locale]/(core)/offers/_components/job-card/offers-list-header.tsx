import { useTranslations } from 'next-intl';
import { cn } from '@/lib/utils';

// The same columns are used by the header, the rows and their skeletons. Below 40rem a row is
// stacked, from 52.5rem it also shows the job type and the experience, from 59rem the post date
// and from 75rem the stack. Each breakpoint is the width at which all its columns fit next to
// the 12rem reserved for the offer name, so recount it after changing a column.
export const OFFER_ROW_GRID =
  '@min-[40rem]:grid @min-[40rem]:items-center @min-[40rem]:gap-x-5 @min-[40rem]:grid-cols-[minmax(12rem,1fr)_5.5rem_4.5rem_auto] @min-[52.5rem]:grid-cols-[minmax(12rem,1fr)_11rem_5.5rem_4.5rem_auto] @min-[59rem]:grid-cols-[minmax(12rem,1fr)_11rem_5.5rem_4.5rem_5.5rem_auto] @min-[75rem]:grid-cols-[minmax(12rem,1.2fr)_11rem_5.5rem_minmax(15rem,1fr)_4.5rem_5.5rem_auto]';

export function OffersListHeader() {
  const t = useTranslations('Offers');

  return (
    <div
      aria-hidden="true"
      className={cn(
        'sticky top-0 z-20 hidden px-5 md:px-6 h-9 text-xs text-muted-foreground bg-background border-b',
        OFFER_ROW_GRID
      )}
    >
      <span>{t('columns.offer')}</span>
      <span>{t('columns.type')}</span>
      <span className="hidden @min-[52.5rem]:block">{t('columns.experience')}</span>
      <span className="hidden @min-[75rem]:block">{t('columns.stack')}</span>
      <span className="text-right">{t('columns.salary')}</span>
      <span className="hidden @min-[59rem]:block">{t('columns.posted')}</span>
      <span className="w-52" />
    </div>
  );
}

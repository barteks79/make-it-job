import { cn } from '@/lib/utils';

// The same columns are used by the header, the rows and their skeletons.
// Below 40rem a row is stacked, from 48rem it also shows the job type and the experience,
// from 60rem the stack and the post date.
export const OFFER_ROW_GRID =
  '@min-[40rem]:grid @min-[40rem]:items-center @min-[40rem]:gap-x-5 @min-[40rem]:grid-cols-[minmax(0,1fr)_4.5rem_4.5rem_auto] @min-[48rem]:grid-cols-[minmax(0,1fr)_10rem_5.5rem_4.5rem_auto] @min-[60rem]:grid-cols-[minmax(0,1.2fr)_10rem_5.5rem_minmax(15rem,1fr)_4.5rem_5rem_auto]';

export function OffersListHeader() {
  return (
    <div
      aria-hidden="true"
      className={cn(
        'sticky top-0 z-20 hidden px-5 md:px-6 h-9 text-xs text-muted-foreground bg-background border-b',
        OFFER_ROW_GRID
      )}
    >
      <span>Offer</span>
      <span>Type</span>
      <span className="hidden @min-[48rem]:block">Experience</span>
      <span className="hidden @min-[60rem]:block">Stack</span>
      <span className="text-right">Salary</span>
      <span className="hidden @min-[60rem]:block">Posted</span>
      <span className="w-41" />
    </div>
  );
}

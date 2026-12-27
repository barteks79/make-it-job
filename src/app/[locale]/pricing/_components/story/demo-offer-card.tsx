import { useFormatter } from 'next-intl';
import { type DemoOffer } from '@/config/pricing-story';

import { CompanyMark } from '@/components/custom/company-mark';
import { OptionLabel } from '@/components/custom/option-label';
import { Spotlight } from '@/components/custom/spotlight';
import { cn } from '@/lib/utils';

type DemoOfferCardProps = React.PropsWithChildren<{
  offer: DemoOffer;
  className?: string;
}>;

// A picture of an offer, not a real one. `children` go to the right side
export function DemoOfferCard({ offer, className, children }: DemoOfferCardProps) {
  const format = useFormatter();

  return (
    <div className={cn('relative isolate flex flex-col gap-3.5 p-4 rounded-xl bg-card shadow-raised', className)}>
      <Spotlight />
      <div className="flex items-center gap-3">
        <CompanyMark name={offer.company} className="size-10" />

        <div className="flex flex-col flex-1 min-w-0">
          <p className="text-sm font-medium truncate">{offer.position}</p>
          <p className="text-sm text-muted-foreground truncate">
            {offer.company} · <OptionLabel group="workType" value={offer.workType} /> · {format.number(offer.salary, 'salary')}
          </p>
        </div>

        {children}
      </div>
    </div>
  );
}

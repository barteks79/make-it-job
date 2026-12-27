import { type DemoOffer } from '@/config/pricing-story';

import { CompanyMark } from '@/components/custom/company-mark';
import { JobTypeBadge } from '../../../offers/_components/job-card/job-tag-badge';
import { cn, formatSalary } from '@/lib/utils';

type DemoOfferCardProps = React.PropsWithChildren<{
  offer: DemoOffer;
  hasTags?: boolean;
  className?: string;
}>;

// A picture of an offer, not a real one. `children` go to the right side
export function DemoOfferCard({ offer, hasTags, className, children }: DemoOfferCardProps) {
  return (
    <div className={cn('flex flex-col gap-3.5 p-4 rounded-xl bg-card shadow-raised', className)}>
      <div className="flex items-center gap-3">
        <CompanyMark name={offer.company} className="size-10" />

        <div className="flex flex-col flex-1 min-w-0">
          <p className="text-sm font-medium truncate">{offer.position}</p>
          <p className="text-sm text-muted-foreground truncate">
            {offer.company} · {hasTags ? undefined : `${offer.workType} · `}
            {formatSalary(offer.salary)}
          </p>
        </div>

        {children}
      </div>

      {hasTags ? (
        <ul className="flex gap-1.5">
          <JobTypeBadge type={offer.workType} />
          <JobTypeBadge type={offer.jobType} />
        </ul>
      ) : undefined}
    </div>
  );
}

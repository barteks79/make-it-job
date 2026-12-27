import type { CSSProperties } from 'react';
import { CAROUSEL_OFFERS } from '@/config/pricing-story';

import { CompanyMark } from '@/components/custom/company-mark';
import { JobTypeBadge } from '../../../offers/_components/job-card/job-tag-badge';
import { cn, formatSalary } from '@/lib/utils';
import type { DemoOffer } from '@/config/pricing-story';

// Offers going around the front half of a cylinder. They turn away and blur at both ends.
// `--count` cards fill the half, so the hidden ones have to be the last in the list
export function OfferCarousel() {
  return (
    <div
      aria-hidden
      className="carousel group arrive self-stretch -mx-4 py-10 overflow-clip [--delay:360ms] [--count:5] [--card:10.5rem] md:[--count:7] md:[--card:13.5rem] lg:[--count:9] lg:[--card:14.5rem]"
    >
      <div className="carousel-wheel grid place-items-center *:[grid-area:1/1]">
        {CAROUSEL_OFFERS.map((offer, index) => (
          <div
            key={offer.position}
            className={cn(
              'carousel-card w-(--card) group-hover:[animation-play-state:paused]',
              index >= 5 ? 'hidden md:block' : undefined,
              index >= 7 ? 'md:hidden lg:block' : undefined
            )}
            style={{ '--index': index } as CSSProperties}
          >
            <CarouselCard offer={offer} />
          </div>
        ))}
      </div>
    </div>
  );
}

function CarouselCard({ offer }: { offer: DemoOffer }) {
  return (
    <div className="flex flex-col gap-4 p-4 md:p-5 rounded-2xl bg-card shadow-raised">
      <CompanyMark name={offer.company} className="size-10" />

      <div className="flex flex-col">
        <p className="text-sm md:text-base font-medium truncate">{offer.position}</p>
        <p className="text-sm text-muted-foreground truncate">{offer.company}</p>
        <p className="pt-2 text-sm font-medium tabular-nums">{formatSalary(offer.salary)}</p>
      </div>

      <ul className="flex gap-1.5">
        <JobTypeBadge type={offer.workType} />
        <JobTypeBadge type={offer.jobType} className="hidden md:flex" />
      </ul>
    </div>
  );
}

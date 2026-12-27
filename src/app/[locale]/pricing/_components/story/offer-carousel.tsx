import { useFormatter } from 'next-intl';
import type { CSSProperties } from 'react';
import { CAROUSEL_OFFERS } from '@/config/pricing-story';

import { CompanyMark } from '@/components/custom/company-mark';
import { Spotlight } from '@/components/custom/spotlight';
import { JobTypeBadge } from '@/app/[locale]/(core)/offers/_components/job-card/job-tag-badge';
import { cn } from '@/lib/utils';
import type { DemoOffer } from '@/config/pricing-story';

// Very wide windows need more cards than there are offers. The repeated ones start from the
// middle of the list, so two cards of the same offer are never close to each other
const SLIDES: Readonly<DemoOffer[]> = [...CAROUSEL_OFFERS, ...CAROUSEL_OFFERS.slice(5)];

// Offers going around the front half of a cylinder, from one edge of the window to the other.
// They turn away and blur at both ends. `--count` has to match `getVisibility`
export function OfferCarousel() {
  return (
    <div
      aria-hidden
      className="carousel arrive self-stretch -mx-4 py-10 overflow-clip [--delay:360ms] [--count:5] sm:[--count:7] lg:[--count:9] min-[76rem]:[--count:11] min-[90rem]:[--count:13] min-[112rem]:[--count:17] min-[150rem]:[--count:21]"
    >
      <div className="carousel-wheel grid place-items-center *:[grid-area:1/1]">
        {SLIDES.map((offer, index) => (
          <div
            key={index}
            className={cn('carousel-card w-(--card)', getVisibility(index))}
            style={{ '--index': index } as CSSProperties}
          >
            <CarouselCard offer={offer} />
          </div>
        ))}
      </div>
    </div>
  );
}

// Has a real border instead of `shadow-raised`: browsers lose thin lines that lie on the very
// edge of a card turned in 3D. The soft shadow reaches further out, so the border is not there
function CarouselCard({ offer }: { offer: DemoOffer }) {
  const format = useFormatter();

  return (
    <div className="relative isolate flex flex-col gap-4 p-3.5 md:p-5 border-[1.5px] border-foreground/15 rounded-2xl bg-card shadow-[0_2px_8px_var(--raised-shade)]">
      {/* Reaches over the border */}
      <Spotlight isMoving className="-inset-[1.5px]" />
      <CompanyMark name={offer.company} className="size-10" />

      <div className="flex flex-col">
        <p className="text-[0.8125rem] md:text-base font-medium truncate">{offer.position}</p>
        <p className="text-sm text-muted-foreground truncate">{offer.company}</p>
        <p className="pt-2 text-sm font-medium tabular-nums">
          {format.number(offer.salary, 'salary')}
        </p>
      </div>

      <ul className="flex gap-1.5">
        <JobTypeBadge type={offer.workType} />
        <JobTypeBadge type={offer.jobType} className="hidden md:flex" />
      </ul>
    </div>
  );
}

function getVisibility(index: number) {
  if (index < 5) return undefined;
  if (index < 7) return 'hidden sm:block';
  if (index < 9) return 'hidden lg:block';
  if (index < 11) return 'hidden min-[76rem]:block';
  if (index < 13) return 'hidden min-[90rem]:block';
  if (index < 17) return 'hidden min-[112rem]:block';
  return 'hidden min-[150rem]:block';
}

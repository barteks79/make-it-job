import { getLatestPosts, type LatestPost } from '@/lib/post/get-latest-posts';
import { io } from 'next/cache';
import Link from 'next/link';

import { Badge } from '@/components/ui/badge';
import { CompanyMark } from '@/components/custom/company-mark';
import { TAG_TONES } from '@/config/tag-tones';
import { cn, formatSalary } from '@/lib/utils';
import { Strands } from '../../_components/strands';

const OFFERS_LIMIT = 4;
const LINES = 56;

// Where the offers start, in percent of the panel width. Has to match `left-[40%]` below
const OFFERS_LEFT = 40;

export async function LatestOffers() {
  await io(); // new offers should show up without a new build

  // Only a decoration of the sign-in page, so signing in has to work without the offers too
  const offers = await getLatestPosts(OFFERS_LIMIT).catch(error => {
    console.error('Loading the latest offers failed', error);
    return [];
  });

  return (
    <>
      <Strands
        paths={getPaths(offers.length)}
        direction="right"
        className="motion-safe:animate-reveal-right"
      />

      <ul className="absolute inset-y-0 right-8 left-[40%] grid auto-rows-fr">
        {offers.map((offer, index) => (
          <li
            key={offer.id}
            className="flex items-center min-h-0 motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-left-4 motion-safe:duration-500 motion-safe:fill-mode-backwards"
            style={{ animationDelay: `${650 + index * 90}ms` }}
          >
            <OfferLink offer={offer} />
          </li>
        ))}
      </ul>
    </>
  );
}

function OfferLink({ offer }: { offer: LatestPost }) {
  return (
    <Link
      href={`/offers?job=${offer.id}`}
      className="flex items-center gap-3 w-full max-w-md p-3.5 rounded-xl bg-card shadow-raised outline-none transition-colors hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring/60"
    >
      <CompanyMark name={offer.companyName} />

      <span className="flex flex-col flex-1 min-w-0">
        <span className="text-sm font-medium truncate">{offer.position}</span>
        <span className="text-sm text-muted-foreground truncate">{offer.companyName}</span>
      </span>

      <span className="flex flex-col items-end gap-1 shrink-0">
        <span className="text-sm font-medium tabular-nums">{formatSalary(offer.salary)}</span>
        <Badge variant="outline" className={cn('font-normal', TAG_TONES[offer.workType])}>
          {offer.workType}
        </Badge>
      </span>
    </Link>
  );
}

// The lines come in from the side of the form as one twisted ribbon, then split into equal
// groups, and each group ends at the middle of an offer
function getPaths(offersCount: number) {
  return Array.from({ length: LINES }, (_, index) => {
    const position = index / (LINES - 1);
    const startY = 62 + 20 * Math.cos(Math.PI * position);
    const twistY = 50 - 34 * Math.cos(Math.PI * position + 0.5);

    if (offersCount === 0) {
      const endY = 50 + 40 * Math.cos(Math.PI * position + 1);
      return `M0 ${toFixed(startY)}C40 ${toFixed(twistY)} 60 ${toFixed(twistY)} 100 ${toFixed(endY)}`;
    }

    const offerIndex = Math.floor((index / LINES) * offersCount);
    const endY = ((offerIndex + 0.5) / offersCount) * 100;

    return `M0 ${toFixed(startY)}C${OFFERS_LEFT * 0.45} ${toFixed(twistY)} ${OFFERS_LEFT * 0.5} ${toFixed(endY)} ${OFFERS_LEFT} ${toFixed(endY)}`;
  });
}

function toFixed(value: number) {
  return value.toFixed(2);
}

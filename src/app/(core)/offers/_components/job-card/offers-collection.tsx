import { type OffersView } from '@/config/offers-view';
import { JobPostCard, JobPostCardSkeleton } from './job-card';
import { JobPostRow, JobPostRowSkeleton } from './job-row';
import { OffersLayoutView } from './offers-layout-view';
import { OffersListHeader } from './offers-list-header';
import { type OfferItemProps } from './offer-item';
import { cn } from '@/lib/utils';

const SKELETON_KEYS = Array.from({ length: 6 }, (_, idx) => idx);

// The list of offers in the layout chosen by the user, shared by the offers and bookmarks pages
export function OffersCollection({
  offers,
  savedView,
  itemClassName
}: {
  offers: OfferItemProps[];
  savedView: OffersView;
  itemClassName?: string;
}) {
  return (
    <OffersLayoutView
      savedView={savedView}
      table={
        <OffersTable>
          {offers.map(offer => (
            <li key={offer.post.id} className={cn('border-b', itemClassName)}>
              <JobPostRow {...offer} />
            </li>
          ))}
        </OffersTable>
      }
      cards={
        <OffersGrid>
          {offers.map(offer => (
            <li key={offer.post.id} className={itemClassName}>
              <JobPostCard {...offer} />
            </li>
          ))}
        </OffersGrid>
      }
    />
  );
}

export function OffersCollectionSkeleton({ savedView }: { savedView: OffersView }) {
  return (
    <OffersLayoutView
      savedView={savedView}
      table={
        <OffersTable>
          {SKELETON_KEYS.map(key => (
            <li key={key} className="border-b">
              <JobPostRowSkeleton />
            </li>
          ))}
        </OffersTable>
      }
      cards={
        <OffersGrid>
          {SKELETON_KEYS.map(key => (
            <li key={key}>
              <JobPostCardSkeleton />
            </li>
          ))}
        </OffersGrid>
      }
    />
  );
}

function OffersTable({ children }: React.PropsWithChildren) {
  return (
    <>
      <OffersListHeader />
      <ul>{children}</ul>
    </>
  );
}

function OffersGrid({ children }: React.PropsWithChildren) {
  return (
    <ul className="grid grid-cols-1 gap-3 md:gap-4 p-4 md:p-6 @min-[40rem]:grid-cols-2 @min-[68rem]:grid-cols-3">
      {children}
    </ul>
  );
}

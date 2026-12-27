import { Suspense } from 'react';
import { auth } from '@/lib/auth';
import { getOfferActivity } from '@/lib/hiring/get-offer-activity';
import { getOwnedOffers, type OwnedOffer } from '@/lib/hiring/get-owned-offers';
import { headers } from 'next/headers';
import Link from 'next/link';
import { unauthorized } from 'next/navigation';
import { io } from 'next/cache';
import { PlusIcon } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Toaster } from '@/components/ui/sonner';
import { ActivityPanel, ActivityPanelSkeleton } from './_components/activity-panel';
import { NoOffers } from './_components/no-offers';
import { OffersList, OffersListSkeleton } from './_components/offers-list';
import { StateTabs } from './_components/state-tabs';

type MyOffersProps = { searchParams: Promise<{ state?: string }> };

export default function MyOffersPage({ searchParams }: MyOffersProps) {
  return (
    <div className="flex flex-col flex-1 gap-6 max-w-6xl pb-8">
      <header className="flex flex-wrap justify-between items-end gap-4">
        <div className="flex flex-col gap-1">
          <h1 className="text-3xl font-bold tracking-tight">My offers</h1>
          <p className="text-muted-foreground">How your offers are doing and who applied.</p>
        </div>

        <Button asChild>
          <Link href="/dashboard/new-offer">
            <PlusIcon />
            New offer
          </Link>
        </Button>
      </header>

      <Suspense fallback={<MyOffersSkeleton />}>
        <MyOffers searchParams={searchParams} />
      </Suspense>

      <Toaster position="top-center" />
    </div>
  );
}

async function MyOffers({ searchParams }: MyOffersProps) {
  await io(); // the session and the statistics depend on the current time
  const data = await auth.api.getSession({ headers: await headers() });
  if (!data) unauthorized();

  const { id: userId } = data.user;
  const [{ state }, offers, activity] = await Promise.all([
    searchParams,
    getOwnedOffers({ userId }),
    getOfferActivity({ userId })
  ]);

  if (offers.length === 0) return <NoOffers />;

  const openOffers = offers.filter(({ post }) => !post.closedAt);
  const closedOffers = offers.filter(({ post }) => post.closedAt);
  const visibleOffers =
    state === 'open'
      ? openOffers
      : state === 'closed'
        ? closedOffers
        : [...openOffers, ...closedOffers];

  const recentViews = activity.reduce((sum, { views }) => sum + views, 0);
  const recentApplications = activity.reduce((sum, { applications }) => sum + applications, 0);

  return (
    <>
      <ActivityPanel
        activity={activity}
        statistics={[
          {
            label: 'Open offers',
            value: openOffers.length,
            hint: closedOffers.length > 0 ? `${closedOffers.length} closed` : 'None closed'
          },
          {
            label: 'Views',
            value: sumOf(offers, 'views'),
            hint: `${recentViews} in the last ${activity.length} days`
          },
          {
            label: 'Applications',
            value: sumOf(offers, 'applications'),
            hint: `${recentApplications} in the last ${activity.length} days`
          },
          {
            label: 'To review',
            value: sumOf(offers, 'pending'),
            hint: 'Waiting for your decision'
          }
        ]}
      />

      <section className="flex flex-col gap-3">
        <div className="flex flex-wrap justify-between items-center gap-3">
          <h2 className="font-semibold tracking-tight">Offers</h2>
          <StateTabs />
        </div>

        {visibleOffers.length > 0 ? (
          <OffersList offers={visibleOffers} />
        ) : (
          <p className="py-10 text-sm text-center text-muted-foreground">
            {state === 'closed' ? 'You have no closed offers.' : 'You have no open offers.'}
          </p>
        )}
      </section>
    </>
  );
}

function MyOffersSkeleton() {
  return (
    <>
      <ActivityPanelSkeleton />
      <OffersListSkeleton />
    </>
  );
}

type OfferNumbers = 'views' | 'applications' | 'pending';

const sumOf = (offers: OwnedOffer[], key: OfferNumbers) =>
  offers.reduce((sum, offer) => sum + offer[key], 0);

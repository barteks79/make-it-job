import { Suspense } from 'react';
import { auth } from '@/lib/auth';
import { getOfferActivity } from '@/lib/hiring/get-offer-activity';
import { getOwnedOffers, type OwnedOffer } from '@/lib/hiring/get-owned-offers';
import { headers } from 'next/headers';
import { Link } from '@/i18n/navigation';
import { unauthorized } from 'next/navigation';
import { io } from 'next/cache';
import { getTranslations } from 'next-intl/server';
import { useTranslations } from 'next-intl';
import { PlusIcon } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Toaster } from '@/components/ui/sonner';
import { createPageMetadata } from '@/lib/page-metadata';
import { ActivityPanel, ActivityPanelSkeleton } from './_components/activity-panel';
import { NoOffers } from './_components/no-offers';
import { OffersList, OffersListSkeleton } from './_components/offers-list';
import { StateTabs } from './_components/state-tabs';

type MyOffersProps = { searchParams: Promise<{ state?: string }> };

// The browser shows a visited page again without loading it, for 1 minute. Short, because other
// people change it too
export const unstable_dynamicStaleTime = 60;

export const generateMetadata = createPageMetadata({
  title: 'MyOffers.title',
  description: 'MyOffers.text'
});

export default function MyOffersPage({ searchParams }: MyOffersProps) {
  const t = useTranslations('MyOffers');

  return (
    <div className="flex flex-col flex-1 gap-6 max-w-6xl pb-8">
      <header className="flex flex-wrap justify-between items-end gap-4">
        <div className="flex flex-col gap-1">
          <h1 className="text-3xl font-bold tracking-tight">{t('title')}</h1>
          <p className="text-muted-foreground">{t('text')}</p>
        </div>

        <Button asChild>
          <Link href="/dashboard/new-offer">
            <PlusIcon />
            {t('newOffer')}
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
  const t = await getTranslations('MyOffers');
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
            label: t('numbers.open'),
            value: openOffers.length,
            hint:
              closedOffers.length > 0
                ? t('numbers.closed', { count: closedOffers.length })
                : t('numbers.noneClosed')
          },
          {
            label: t('numbers.views'),
            value: sumOf(offers, 'views'),
            hint: t('numbers.recent', { count: recentViews, days: activity.length })
          },
          {
            label: t('numbers.applications'),
            value: sumOf(offers, 'applications'),
            hint: t('numbers.recent', { count: recentApplications, days: activity.length })
          },
          {
            label: t('numbers.pending'),
            value: sumOf(offers, 'pending'),
            hint: t('numbers.pendingHint')
          }
        ]}
      />

      <section className="flex flex-col gap-3">
        <div className="flex flex-wrap justify-between items-center gap-3">
          <h2 className="font-semibold tracking-tight">{t('offers')}</h2>
          <StateTabs />
        </div>

        {visibleOffers.length > 0 ? (
          <OffersList offers={visibleOffers} />
        ) : (
          <p className="py-10 text-sm text-center text-muted-foreground">
            {state === 'closed' ? t('noClosed') : t('noOpen')}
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

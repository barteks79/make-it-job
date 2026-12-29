import { Suspense } from 'react';
import { auth } from '@/lib/auth';
import { getOfferActivity } from '@/lib/hiring/get-offer-activity';
import { getOwnedOffer } from '@/lib/hiring/get-owned-offer';
import { headers } from 'next/headers';
import { Link } from '@/i18n/navigation';
import { unauthorized } from 'next/navigation';
import { io } from 'next/cache';
import { getTranslations } from 'next-intl/server';
import { useLocale, useTranslations } from 'next-intl';
import { PencilIcon } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { Toaster } from '@/components/ui/sonner';
import { localizePost } from '@/lib/post/localize-post';
import { CompanyMark } from '@/components/custom/company-mark';
import { RelativeDate } from '@/components/custom/relative-date';
import { Salary } from '@/components/custom/salary';
import { createPageMetadata } from '@/lib/page-metadata';
import { ActivityPanel, ActivityPanelSkeleton } from '../_components/activity-panel';
import { OfferMenu } from '../_components/offer-menu';
import { OfferNotFound } from '../_components/offer-not-found';
import { OfferState } from '../_components/offer-state';
import { ApplicantsPanes, NoApplicants } from './_components/applicants-panes';
import type { OwnedOffer } from '@/lib/hiring/get-owned-offers';

type OfferPageProps = {
  params: Promise<{ offerId: string }>;
  searchParams: Promise<{ applicant?: string; status?: string }>;
};

// The browser shows a visited page again without loading it, for 1 minute. Short, because other
// people change it too
export const unstable_dynamicStaleTime = 60;

export const generateMetadata = createPageMetadata({
  title: 'Metadata.offerDetails.title',
  description: 'Metadata.offerDetails.description'
});

export default function OfferPage(props: OfferPageProps) {
  return (
    <div className="flex flex-col flex-1 gap-6 max-w-6xl pb-8">
      <Suspense fallback={<OfferSkeleton />}>
        <Offer {...props} />
      </Suspense>

      <Toaster position="top-center" />
    </div>
  );
}

async function Offer({ params, searchParams }: OfferPageProps) {
  const t = await getTranslations('MyOffers');
  await io(); // the session and the statistics depend on the current time
  const data = await auth.api.getSession({ headers: await headers() });
  if (!data) unauthorized();

  const { id: userId } = data.user;
  const [{ offerId }, { applicant, status }] = await Promise.all([params, searchParams]);

  const offer = await getOwnedOffer({ offerId, userId });
  if (!offer) return <OfferNotFound />;

  const activity = await getOfferActivity({ userId, offerId });
  const recentViews = activity.reduce((sum, { views }) => sum + views, 0);
  const recentApplications = activity.reduce((sum, { applications }) => sum + applications, 0);

  return (
    <>
      <OfferHeader offer={offer} />

      <ActivityPanel
        activity={activity}
        statistics={[
          {
            label: t('numbers.views'),
            value: offer.views,
            hint: t('numbers.recent', { count: recentViews, days: activity.length })
          },
          {
            label: t('numbers.applications'),
            value: offer.applications,
            hint: t('numbers.recent', { count: recentApplications, days: activity.length })
          },
          {
            label: t('numbers.rate'),
            value: formatRate(offer),
            hint: t('numbers.rateHint')
          },
          { label: t('numbers.pending'), value: offer.pending, hint: t('numbers.pendingHint') }
        ]}
      />

      <section className="flex flex-col gap-3">
        <h2 className="font-semibold tracking-tight">{t('applicants')}</h2>

        {offer.applications > 0 ? (
          <div className="@container flex flex-col h-160">
            <ApplicantsPanes
              offerId={offerId}
              userId={userId}
              selectedId={applicant}
              status={status}
            />
          </div>
        ) : (
          <NoApplicants isClosed={Boolean(offer.post.closedAt)} />
        )}
      </section>
    </>
  );
}

function OfferHeader({ offer }: { offer: OwnedOffer }) {
  const t = useTranslations('MyOffers');
  const { companyName, companyLogo } = offer;
  const post = localizePost(offer.post, useLocale());

  return (
    <header className="flex flex-wrap justify-between items-end gap-4">
      <div className="flex items-center gap-4 min-w-0">
        <CompanyMark
          name={companyName}
          logo={companyLogo}
          className="size-12 md:size-16 text-lg md:text-2xl rounded-xl"
        />

        <div className="flex flex-col gap-1 min-w-0">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <h1 className="text-3xl font-bold tracking-tight wrap-anywhere">{post.position}</h1>
            <OfferState isClosed={Boolean(post.closedAt)} />
          </div>
          <p className="text-muted-foreground">
            {companyName} · <Salary value={post.salary} /> · {t('posted')}{' '}
            <RelativeDate date={post.createdAt} />
          </p>
        </div>
      </div>

      <div className="flex items-center gap-2">
        <Button asChild variant="outline">
          <Link href={`/dashboard/my-offers/${post.id}/edit`}>
            <PencilIcon className="size-3.5" />
            {t('edit')}
          </Link>
        </Button>
        <OfferMenu
          offerId={post.id}
          position={post.position}
          isClosed={Boolean(post.closedAt)}
          className="size-9"
        />
      </div>
    </header>
  );
}

function OfferSkeleton() {
  return (
    <>
      <div className="flex items-center gap-4">
        <Skeleton className="size-12 md:size-16 shrink-0 rounded-xl" />
        <div className="flex flex-col flex-1 gap-2.5">
          <Skeleton className="w-72 max-w-full h-8" />
          <Skeleton className="w-60 max-w-full h-4.5" />
        </div>
      </div>
      <ActivityPanelSkeleton />
      <Skeleton className="h-80 rounded-xl" />
    </>
  );
}

// Offers posted before views were counted can have more applications than views
function formatRate({ views, applications }: OwnedOffer) {
  if (views === 0 || applications > views) return '–';
  return `${Math.round((applications / views) * 100)}%`;
}

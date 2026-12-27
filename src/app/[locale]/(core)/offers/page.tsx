import { Suspense } from 'react';
import { useTranslations } from 'next-intl';
import { getPostsWithCompany, type PostsWithCompanyT } from '@/lib/post/get-posts';
import { getOffersView } from '@/lib/offers-view/get-offers-view';
import { getAppliedFilters, type FilterSearchParams } from '@/lib/filter';

import { OffersCollectionSkeleton } from './_components/job-card/offers-collection';
import { PostsContainer } from './_components/job-card/posts-container';
import { PostsSummary } from './_components/job-card/posts-summary';
import { SummaryBarSkeleton } from './_components/job-card/summary-bar';

export default function JobPosts({ searchParams }: { searchParams: FilterSearchParams }) {
  const t = useTranslations('Offers');
  // Not awaited here, so the page shell can be prerendered
  const postsPromise = getAppliedFilters(searchParams).then(getPostsWithCompany);

  return (
    <section aria-label={t('list')} className="@container flex flex-col flex-1 min-w-0">
      <div className="flex-1 min-h-0 overflow-y-auto scrollbar-thin">
        <Suspense>
          <OffersList postsPromise={postsPromise} />
        </Suspense>
      </div>

      <Suspense fallback={<SummaryBarSkeleton />}>
        <PostsSummary postsPromise={postsPromise} />
      </Suspense>
    </section>
  );
}

// Reads the saved layout first, so the skeleton already has the right shape
async function OffersList({ postsPromise }: { postsPromise: PostsWithCompanyT }) {
  const savedView = await getOffersView();

  return (
    <Suspense fallback={<OffersCollectionSkeleton savedView={savedView} />}>
      <PostsContainer postsPromise={postsPromise} savedView={savedView} />
    </Suspense>
  );
}

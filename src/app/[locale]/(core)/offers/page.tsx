import { Suspense } from 'react';
import { useTranslations } from 'next-intl';
import { getPostsPage, type PostsPage } from '@/lib/post/get-posts';
import { getOffersView } from '@/lib/offers-view/get-offers-view';
import { getAppliedFilters, getPageNumber, type FilterSearchParams } from '@/lib/filter';

import { OffersCollectionSkeleton } from './_components/job-card/offers-collection';
import { PostsContainer } from './_components/job-card/posts-container';
import { PostsSummary } from './_components/job-card/posts-summary';
import { SummaryBarSkeleton } from './_components/job-card/summary-bar';

export default function JobPosts({ searchParams }: { searchParams: FilterSearchParams }) {
  const t = useTranslations('Offers');
  // Not awaited here, so the page shell can be prerendered
  const postsPromise = loadPosts(searchParams);

  return (
    <section aria-label={t('list')} className="@container flex flex-col flex-1 min-w-0">
      <Suspense fallback={<div className="flex-1" />}>
        <OffersList postsPromise={postsPromise} />
      </Suspense>

      <Suspense fallback={<SummaryBarSkeleton />}>
        <PostsSummary postsPromise={postsPromise} />
      </Suspense>
    </section>
  );
}

async function loadPosts(searchParams: FilterSearchParams) {
  const [filters, page] = await Promise.all([
    getAppliedFilters(searchParams),
    getPageNumber(searchParams)
  ]);

  return getPostsPage(filters, page);
}

// Reads the saved layout first, so the skeleton already has the right shape
async function OffersList({ postsPromise }: { postsPromise: Promise<PostsPage> }) {
  const savedView = await getOffersView();

  return (
    <Suspense
      fallback={
        <div className="flex-1 min-h-0 overflow-hidden">
          <OffersCollectionSkeleton savedView={savedView} />
        </div>
      }
    >
      <PostsContainer postsPromise={postsPromise} savedView={savedView} />
    </Suspense>
  );
}

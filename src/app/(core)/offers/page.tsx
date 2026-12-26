import { Suspense } from 'react';
import { getPostsWithCompany, type PostsWithCompanyT } from '@/lib/post/get-posts';
import { getOffersView } from '@/lib/offers-view/get-offers-view';
import { getAppliedFilters, type FilterSearchParams } from '@/lib/filter';

import { PostsContainer, PostsContainerSkeleton } from './_components/job-card/posts-container';
import { PostsSummary, PostsSummarySkeleton } from './_components/job-card/posts-summary';

export default function JobPosts({ searchParams }: { searchParams: FilterSearchParams }) {
  // Not awaited here, so the page shell can be prerendered
  const postsPromise = getAppliedFilters(searchParams).then(getPostsWithCompany);

  return (
    <section aria-label="Job offers" className="@container flex flex-col flex-1 min-w-0">
      <div className="flex-1 min-h-0 overflow-y-auto scrollbar-thin">
        <Suspense>
          <OffersList postsPromise={postsPromise} />
        </Suspense>
      </div>

      <Suspense fallback={<PostsSummarySkeleton />}>
        <PostsSummary postsPromise={postsPromise} />
      </Suspense>
    </section>
  );
}

// Reads the saved layout first, so the skeleton already has the right shape
async function OffersList({ postsPromise }: { postsPromise: PostsWithCompanyT }) {
  const savedView = await getOffersView();

  return (
    <Suspense fallback={<PostsContainerSkeleton savedView={savedView} />}>
      <PostsContainer postsPromise={postsPromise} savedView={savedView} />
    </Suspense>
  );
}

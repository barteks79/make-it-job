import { Suspense } from 'react';
import { getPostsWithCompany } from '@/lib/post/get-posts';
import { getAppliedFilters, type FilterSearchParams } from '@/lib/filter';

import { OffersListHeader } from './_components/job-card/offers-list-header';
import { PostsContainer, PostsContainerSkeleton } from './_components/job-card/posts-container';
import { PostsSummary, PostsSummarySkeleton } from './_components/job-card/posts-summary';

export default function JobPosts({ searchParams }: { searchParams: FilterSearchParams }) {
  // Not awaited here, so the page shell can be prerendered
  const postsPromise = getAppliedFilters(searchParams).then(getPostsWithCompany);

  return (
    <section aria-label="Job offers" className="@container flex flex-col flex-1 min-w-0">
      <div className="flex-1 min-h-0 overflow-y-auto scrollbar-thin">
        <OffersListHeader />

        <Suspense fallback={<PostsContainerSkeleton />}>
          <PostsContainer postsPromise={postsPromise} />
        </Suspense>
      </div>

      <Suspense fallback={<PostsSummarySkeleton />}>
        <PostsSummary postsPromise={postsPromise} />
      </Suspense>
    </section>
  );
}

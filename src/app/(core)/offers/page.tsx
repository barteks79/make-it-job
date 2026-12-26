import { Suspense } from 'react';
import { getPostsWithCompany } from '@/lib/post/get-posts';
import { getAppliedFilters, type FilterSearchParams } from '@/lib/filter';

import { Skeleton } from '@/components/ui/skeleton';
import { SortingSelect } from './_components/sorting-select';
import { PostsContainer, PostsContainerSkeleton } from './_components/job-card/posts-container';
import { PostsCount } from './_components/job-card/posts-count';

export default function JobPosts({ searchParams }: { searchParams: FilterSearchParams }) {
  // Not awaited here, so the page shell can be prerendered
  const postsPromise = getAppliedFilters(searchParams).then(getPostsWithCompany);

  return (
    <section className="@container flex flex-col flex-1 pt-4 gap-3 md:gap-4">
      <div className="flex justify-between items-center px-5 md:px-7">
        <p className="text-sm md:text-base text-muted-foreground">
          Showing{' '}
          <span className="text-foreground font-semibold">
            <Suspense fallback={0}>
              <PostsCount postsPromise={postsPromise} />
            </Suspense>
          </span>{' '}
          jobs in total
        </p>

        <Suspense fallback={<Skeleton className="w-45 h-8" />}>
          <SortingSelect />
        </Suspense>
      </div>

      <div className="overflow-y-scroll flex-1 pb-4 px-5 md:pb-5 md:px-7">
        <ul className="grid grid-cols-1 md:grid-cols-2 3xl:@min-[60rem]:grid-cols-3 gap-5 items-stretch">
          <Suspense fallback={<PostsContainerSkeleton />}>
            <PostsContainer postsPromise={postsPromise} />
          </Suspense>
        </ul>
      </div>
    </section>
  );
}

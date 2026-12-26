import { Suspense } from 'react';

import { LastOffer } from './_components/last-offer';
import { PostDetails } from './_components/post-details';
import { PostDetailsSkeleton } from './_components/post-details-skeleton';

type SearchParams = Promise<{ job?: string }>;

export default function DetailsView({ searchParams }: { searchParams: SearchParams }) {
  return (
    <Suspense fallback={<PostDetailsSkeleton />}>
      <SelectedPost searchParams={searchParams} />
    </Suspense>
  );
}

async function SelectedPost({ searchParams }: { searchParams: SearchParams }) {
  const { job: postId } = await searchParams;

  return (
    <LastOffer>
      {postId ? (
        <Suspense key={postId} fallback={<PostDetailsSkeleton />}>
          <PostDetails postId={postId} />
        </Suspense>
      ) : undefined}
    </LastOffer>
  );
}

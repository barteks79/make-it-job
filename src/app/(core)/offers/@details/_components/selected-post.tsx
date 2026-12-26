import { Suspense } from 'react';

import { LastOffer } from './last-offer';
import { PostDetails } from './post-details';
import { PostDetailsSkeleton } from './post-details-skeleton';

type SelectedPostProps = { searchParams: Promise<{ job?: string }> };

export function SelectedPost({ searchParams }: SelectedPostProps) {
  return (
    <Suspense fallback={<PostDetailsSkeleton />}>
      <SelectedPostDetails searchParams={searchParams} />
    </Suspense>
  );
}

async function SelectedPostDetails({ searchParams }: SelectedPostProps) {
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

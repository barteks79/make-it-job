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
      {/* No <Suspense> here: DetailsPanel shows the skeleton while another offer is loading,
          and React would keep a second one on screen for 300 ms more */}
      {postId ? <PostDetails key={postId} postId={postId} /> : undefined}
    </LastOffer>
  );
}

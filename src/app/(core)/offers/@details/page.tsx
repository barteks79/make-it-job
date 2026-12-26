import { Suspense } from 'react';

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

  return postId ? (
    <Suspense key={postId} fallback={<PostDetailsSkeleton />}>
      <PostDetails postId={postId} />
    </Suspense>
  ) : undefined;
}

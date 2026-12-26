import { auth } from '@/lib/auth';
import { headers } from 'next/headers';
import { io } from 'next/cache';

import { type PostsWithCompanyT } from '@/lib/post/get-posts';
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle
} from '@/components/ui/empty';
import { SearchXIcon } from 'lucide-react';
import { JobPostCard, JobPostCardSkeleton } from './job-card';

export async function PostsContainer({
  postsPromise
}: {
  postsPromise: PostsWithCompanyT;
}) {
  await io(); // reading the session checks the current time, so it has to happen at request time
  const data = await auth.api.getSession({ headers: await headers() });
  const posts = await postsPromise;

  return posts.length > 0 ? (
    <ul>
      {posts.map(({ post, company }) => (
        <li key={post.id} className="border-b">
          <JobPostCard userId={data?.user.id} post={post} company={company} />
        </li>
      ))}
    </ul>
  ) : (
    <Empty className="py-20">
      <EmptyHeader>
        <EmptyMedia variant="icon">
          <SearchXIcon />
        </EmptyMedia>
        <EmptyTitle>No offers match these filters</EmptyTitle>
        <EmptyDescription>Clear a filter or widen the salary range to see more.</EmptyDescription>
      </EmptyHeader>
    </Empty>
  );
}

export function PostsContainerSkeleton() {
  return (
    <ul>
      {Array.from({ length: 6 }).map((_, idx) => (
        <li key={idx} className="border-b">
          <JobPostCardSkeleton />
        </li>
      ))}
    </ul>
  );
}

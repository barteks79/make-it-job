import { auth } from '@/lib/auth';
import { getAppliedPostIds } from '@/lib/application/get-applied-post-ids';
import { getIsBookmarked } from '@/lib/bookmark/get-is-bookmarked';
import { headers } from 'next/headers';
import { io } from 'next/cache';

import { type PostsWithCompanyT } from '@/lib/post/get-posts';
import { type OffersView } from '@/config/offers-view';
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle
} from '@/components/ui/empty';
import { SearchXIcon } from 'lucide-react';
import { JobPostCard, JobPostCardSkeleton } from './job-card';
import { JobPostRow, JobPostRowSkeleton } from './job-row';
import { OffersLayoutView } from './offers-layout-view';
import { OffersListHeader } from './offers-list-header';

const SKELETON_KEYS = Array.from({ length: 6 }, (_, idx) => idx);

export async function PostsContainer({
  postsPromise,
  savedView
}: {
  postsPromise: PostsWithCompanyT;
  savedView: OffersView;
}) {
  // Reading the session and the relative dates need the current time,
  // so both have to happen at request time
  await io();
  const data = await auth.api.getSession({ headers: await headers() });
  const userId = data?.user.id;
  const [posts, appliedPostIds] = await Promise.all([postsPromise, getAppliedPostIds(userId)]);

  const offers = await Promise.all(
    posts.map(async ({ post, company }) => ({
      post,
      company,
      isSignedIn: Boolean(userId),
      isBookmarked: await getIsBookmarked(post.id, userId),
      isApplied: appliedPostIds.includes(post.id)
    }))
  );

  return offers.length > 0 ? (
    <OffersLayoutView
      savedView={savedView}
      table={
        <OffersTable>
          {offers.map(offer => (
            <li key={offer.post.id} className="border-b">
              <JobPostRow {...offer} />
            </li>
          ))}
        </OffersTable>
      }
      cards={
        <OffersGrid>
          {offers.map(offer => (
            <li key={offer.post.id}>
              <JobPostCard {...offer} />
            </li>
          ))}
        </OffersGrid>
      }
    />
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

export function PostsContainerSkeleton({ savedView }: { savedView: OffersView }) {
  return (
    <OffersLayoutView
      savedView={savedView}
      table={
        <OffersTable>
          {SKELETON_KEYS.map(key => (
            <li key={key} className="border-b">
              <JobPostRowSkeleton />
            </li>
          ))}
        </OffersTable>
      }
      cards={
        <OffersGrid>
          {SKELETON_KEYS.map(key => (
            <li key={key}>
              <JobPostCardSkeleton />
            </li>
          ))}
        </OffersGrid>
      }
    />
  );
}

function OffersTable({ children }: React.PropsWithChildren) {
  return (
    <>
      <OffersListHeader />
      <ul>{children}</ul>
    </>
  );
}

function OffersGrid({ children }: React.PropsWithChildren) {
  return (
    <ul className="grid grid-cols-1 gap-3 md:gap-4 p-4 md:p-6 @min-[40rem]:grid-cols-2 @min-[68rem]:grid-cols-3">
      {children}
    </ul>
  );
}

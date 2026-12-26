import { Suspense } from 'react';
import { auth } from '@/lib/auth';
import { getAppliedPostIds } from '@/lib/application/get-applied-post-ids';
import { getUserBookmarks, type UserBookmark } from '@/lib/bookmark/get-user-bookmarks';
import { getOffersView } from '@/lib/offers-view/get-offers-view';
import { unauthorized } from 'next/navigation';
import { headers } from 'next/headers';
import { io } from 'next/cache';

import {
  OffersCollection,
  OffersCollectionSkeleton
} from '../../offers/_components/job-card/offers-collection';
import { SummaryBarSkeleton } from '../../offers/_components/job-card/summary-bar';
import { BookmarksSummary } from './bookmarks-summary';
import { NoBookmarks } from './no-bookmarks';
import { type OffersView } from '@/config/offers-view';

export type BookmarksSearchParams = Promise<{ order?: string; q?: string; job?: string }>;

type BookmarksListProps = { searchParams: BookmarksSearchParams };

// Reads the saved layout first, so the skeleton already has the right shape
export async function BookmarksList({ searchParams }: BookmarksListProps) {
  const savedView = await getOffersView();

  return (
    <Suspense fallback={<BookmarksListSkeleton savedView={savedView} />}>
      <SavedOffers searchParams={searchParams} savedView={savedView} />
    </Suspense>
  );
}

async function SavedOffers({
  searchParams,
  savedView
}: BookmarksListProps & { savedView: OffersView }) {
  await io(); // the session and the relative dates depend on the current time
  const data = await auth.api.getSession({ headers: await headers() });
  if (!data) unauthorized();

  const { order, q: query = '' } = await searchParams;
  const { id: userId } = data.user;

  const [bookmarks, appliedPostIds] = await Promise.all([
    getUserBookmarks({ userId, order: order === 'latest' ? 'latest' : 'recent' }),
    getAppliedPostIds(userId)
  ]);

  const offers = bookmarks
    .filter(bookmark => matchesQuery(bookmark, query))
    .map(({ post, company }) => ({
      post,
      company,
      isSignedIn: true,
      isBookmarked: true,
      isApplied: appliedPostIds.includes(post.id),
      // The offer details are visible only on screens this wide
      detailsClassName: 'hidden xl:inline-flex'
    }));

  if (offers.length === 0) return <NoBookmarks query={bookmarks.length > 0 ? query : ''} />;

  return (
    <>
      <div className="flex-1 min-h-0 overflow-y-auto scrollbar-thin">
        {/* An offer disappears right after its bookmark is unpressed, before the server responds */}
        <OffersCollection
          offers={offers}
          savedView={savedView}
          itemClassName="has-[[aria-pressed=false]]:hidden"
        />
      </div>

      <BookmarksSummary offers={offers} />
    </>
  );
}

function BookmarksListSkeleton({ savedView }: { savedView: OffersView }) {
  return (
    <>
      <div className="flex-1 min-h-0 overflow-hidden">
        <OffersCollectionSkeleton savedView={savedView} />
      </div>

      <SummaryBarSkeleton />
    </>
  );
}

function matchesQuery({ post, company }: UserBookmark, query: string) {
  return [
    post.position,
    company.name,
    post.description,
    post.experience,
    post.workType,
    post.jobType,
    ...post.tags
  ]
    .join(' ')
    .toLowerCase()
    .includes(query.trim().toLowerCase());
}

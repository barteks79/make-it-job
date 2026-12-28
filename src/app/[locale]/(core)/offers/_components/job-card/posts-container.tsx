import { auth } from '@/lib/auth';
import { getAppliedPostIds } from '@/lib/application/get-applied-post-ids';
import { getBookmarkedPostIds } from '@/lib/bookmark/get-bookmarked-post-ids';
import { headers } from 'next/headers';
import { io } from 'next/cache';
import { getLocale, getTranslations } from 'next-intl/server';

import { type PostsPage } from '@/lib/post/get-posts';
import { type OffersView } from '@/config/offers-view';
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle
} from '@/components/ui/empty';
import { SearchXIcon } from 'lucide-react';
import { OffersCollection } from './offers-collection';
import { OffersPagination } from './offers-pagination';
import { localizePost } from '@/lib/post/localize-post';

export async function PostsContainer({
  postsPromise,
  savedView
}: {
  postsPromise: Promise<PostsPage>;
  savedView: OffersView;
}) {
  const t = await getTranslations('Offers');
  // Reading the session and the relative dates need the current time,
  // so both have to happen at request time
  await io();
  const data = await auth.api.getSession({ headers: await headers() });
  const userId = data?.user.id;
  const [{ posts, page, pageCount }, appliedPostIds, bookmarkedPostIds] = await Promise.all([
    postsPromise,
    getAppliedPostIds(userId),
    getBookmarkedPostIds(userId)
  ]);

  const locale = await getLocale();
  const offers = posts.map(({ post, company, ownerId }) => ({
    post: localizePost(post, locale),
    company,
    isSignedIn: Boolean(userId),
    isBookmarked: bookmarkedPostIds.includes(post.id),
    isApplied: appliedPostIds.includes(post.id),
    isOwn: Boolean(userId) && ownerId === userId
  }));

  return (
    // The key makes another page start from its top
    <div key={page} className="flex-1 min-h-0 overflow-y-auto scrollbar-thin">
      {offers.length > 0 ? (
        <OffersCollection offers={offers} savedView={savedView} />
      ) : (
        <Empty className="py-20">
          <EmptyHeader>
            <EmptyMedia variant="icon">
              <SearchXIcon />
            </EmptyMedia>
            <EmptyTitle>{t('empty.title')}</EmptyTitle>
            <EmptyDescription>{t('empty.text')}</EmptyDescription>
          </EmptyHeader>
        </Empty>
      )}

      {pageCount > 1 ? <OffersPagination page={page} pageCount={pageCount} /> : undefined}
    </div>
  );
}

import { auth } from '@/lib/auth';
import { getAppliedPostIds } from '@/lib/application/get-applied-post-ids';
import { getIsBookmarked } from '@/lib/bookmark/get-is-bookmarked';
import { headers } from 'next/headers';
import { io } from 'next/cache';
import { getLocale, getTranslations } from 'next-intl/server';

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
import { OffersCollection } from './offers-collection';
import { localizePost } from '@/lib/post/localize-post';

export async function PostsContainer({
  postsPromise,
  savedView
}: {
  postsPromise: PostsWithCompanyT;
  savedView: OffersView;
}) {
  const t = await getTranslations('Offers');
  // Reading the session and the relative dates need the current time,
  // so both have to happen at request time
  await io();
  const data = await auth.api.getSession({ headers: await headers() });
  const userId = data?.user.id;
  const [posts, appliedPostIds] = await Promise.all([postsPromise, getAppliedPostIds(userId)]);

  const locale = await getLocale();
  const offers = await Promise.all(
    posts.map(async ({ post, company }) => ({
      post: localizePost(post, locale),
      company,
      isSignedIn: Boolean(userId),
      isBookmarked: await getIsBookmarked(post.id, userId),
      isApplied: appliedPostIds.includes(post.id)
    }))
  );

  return offers.length > 0 ? (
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
  );
}

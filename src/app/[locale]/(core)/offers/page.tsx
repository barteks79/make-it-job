import { Suspense } from 'react';
import type { Metadata } from 'next';
import { useTranslations } from 'next-intl';
import { getLocale, getTranslations } from 'next-intl/server';
import { getPostById } from '@/lib/post/get-post-by-id';
import { getPostsPage, type PostsPage } from '@/lib/post/get-posts';
import { getOffersView } from '@/lib/offers-view/get-offers-view';
import { getAppliedFilters, getPageNumber, type FilterSearchParams } from '@/lib/filter';

import { OffersCollectionSkeleton } from './_components/job-card/offers-collection';
import { PostsContainer } from './_components/job-card/posts-container';
import { PostsSummary } from './_components/job-card/posts-summary';
import { SummaryBarSkeleton } from './_components/job-card/summary-bar';
import { localizePost } from '@/lib/post/localize-post';

type JobPostsProps = { searchParams: FilterSearchParams };

// The browser shows an offer or a list that was already open again without loading it, for 5 minutes.
// Applying, saving an offer and signing in or out clear what the browser keeps
export const unstable_dynamicStaleTime = 300;

// A link to a chosen offer is named after it, so its preview shows what the offer is about
export async function generateMetadata({ searchParams }: JobPostsProps): Promise<Metadata> {
  const t = await getTranslations('Metadata');
  const { job: postId } = await searchParams;
  const savedJob = typeof postId === 'string' ? await getPostById(postId) : undefined;
  if (!savedJob) return { title: t('offers.title'), description: t('offers.description') };

  const { position, description } = localizePost(savedJob.post, await getLocale());
  return { title: `${position} – ${savedJob.company.name}`, description };
}

export default function JobPosts({ searchParams }: JobPostsProps) {
  const t = useTranslations('Offers');
  // Not awaited here, so the page shell can be prerendered
  const postsPromise = loadPosts(searchParams);

  return (
    <section aria-label={t('list')} className="@container flex flex-col flex-1 min-w-0">
      <Suspense fallback={<div className="flex-1" />}>
        <OffersList postsPromise={postsPromise} />
      </Suspense>

      <Suspense fallback={<SummaryBarSkeleton />}>
        <PostsSummary postsPromise={postsPromise} />
      </Suspense>
    </section>
  );
}

async function loadPosts(searchParams: FilterSearchParams) {
  const [filters, page] = await Promise.all([
    getAppliedFilters(searchParams),
    getPageNumber(searchParams)
  ]);

  return getPostsPage(filters, page);
}

// Reads the saved layout first, so the skeleton already has the right shape
async function OffersList({ postsPromise }: { postsPromise: Promise<PostsPage> }) {
  const savedView = await getOffersView();

  return (
    <Suspense
      fallback={
        <div className="flex-1 min-h-0 overflow-hidden">
          <OffersCollectionSkeleton savedView={savedView} />
        </div>
      }
    >
      <PostsContainer postsPromise={postsPromise} savedView={savedView} />
    </Suspense>
  );
}

import { Suspense } from 'react';
import { useTranslations } from 'next-intl';

import { SelectedOfferProvider } from '@/store/selected-offer-context';
import { Toaster } from '@/components/ui/sonner';
import { createPageMetadata } from '@/lib/page-metadata';
import { DetailsPanel } from '../offers/@details/_components/details-panel';
import { SelectedPost } from '../offers/@details/_components/selected-post';
import { BookmarksHeader } from './_components/bookmarks-header';
import { BookmarksList, type BookmarksSearchParams } from './_components/bookmarks-list';

// The browser shows an offer or a list that was already open again without loading it, for 5 minutes.
// Applying, saving an offer and signing in or out clear what the browser keeps
export const unstable_dynamicStaleTime = 300;

export const generateMetadata = createPageMetadata({
  title: 'Bookmarks.title',
  description: 'Metadata.bookmarks.description'
});

export default function BookmarksPage({ searchParams }: { searchParams: BookmarksSearchParams }) {
  const t = useTranslations('Bookmarks');

  return (
    <main className="flex flex-col flex-1 min-h-0 overflow-hidden">
      <BookmarksHeader />

      <div className="@container flex flex-1 min-h-0">
        <SelectedOfferProvider>
          <section aria-label={t('list')} className="@container flex flex-col flex-1 min-w-0">
            <Suspense>
              <BookmarksList searchParams={searchParams} />
            </Suspense>
          </section>

          <Suspense fallback={null}>
            <DetailsPanel>
              <SelectedPost searchParams={searchParams} />
            </DetailsPanel>
          </Suspense>
        </SelectedOfferProvider>
      </div>

      <Toaster position="top-center" />
    </main>
  );
}

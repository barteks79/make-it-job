import { Suspense } from 'react';
import { useTranslations } from 'next-intl';

import { SelectedOfferProvider } from '@/store/selected-offer-context';
import { Toaster } from '@/components/ui/sonner';
import { createPageMetadata } from '@/lib/page-metadata';
import { DetailsPanel } from '../offers/@details/_components/details-panel';
import { SelectedPost } from '../offers/@details/_components/selected-post';
import { BookmarksHeader } from './_components/bookmarks-header';
import { BookmarksList, type BookmarksSearchParams } from './_components/bookmarks-list';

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

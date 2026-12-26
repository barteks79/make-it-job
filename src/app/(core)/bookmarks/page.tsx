import { Suspense } from 'react';

import { Toaster } from '@/components/ui/sonner';
import { DetailsPanel } from '../offers/@details/_components/details-panel';
import { SelectedPost } from '../offers/@details/_components/selected-post';
import { BookmarksHeader } from './_components/bookmarks-header';
import { BookmarksList, type BookmarksSearchParams } from './_components/bookmarks-list';

export default function BookmarksPage({ searchParams }: { searchParams: BookmarksSearchParams }) {
  return (
    <main className="flex flex-col flex-1 min-h-0 overflow-hidden">
      <BookmarksHeader />

      <div className="@container flex flex-1 min-h-0">
        <section aria-label="Saved offers" className="@container flex flex-col flex-1 min-w-0">
          <Suspense>
            <BookmarksList searchParams={searchParams} />
          </Suspense>
        </section>

        <Suspense fallback={null}>
          <DetailsPanel>
            <SelectedPost searchParams={searchParams} />
          </DetailsPanel>
        </Suspense>
      </div>

      <Toaster position="top-center" />
    </main>
  );
}

import { Suspense } from 'react';

import { Skeleton } from '@/components/ui/skeleton';
import { SortSelect } from '@/components/custom/sort-select';
import { SavedViewSwitch } from '../../offers/_components/saved-view-switch';
import { BookmarksSearch } from './bookmarks-search';
import { type BookmarksOrder } from '@/lib/bookmark/get-user-bookmarks';

const ORDER_OPTIONS = {
  recent: 'Recently saved',
  latest: 'Newest offers'
} as const satisfies Record<BookmarksOrder, string>;

export function BookmarksHeader() {
  return (
    <header className="flex flex-wrap items-center gap-x-2 gap-y-3 shrink-0 px-5 md:px-6 py-3.5 border-b">
      <h1 className="mr-auto text-lg font-semibold tracking-tight">Bookmarks</h1>

      <div className="flex order-1 md:order-none w-[calc(100%-5rem)] md:w-72 md:mr-1 h-9 rounded-full bg-raised shadow-raised focus-within:ring-2 focus-within:ring-ring/60">
        <Suspense>
          <BookmarksSearch />
        </Suspense>
      </div>

      <div className="order-2 md:order-none">
        <SavedViewSwitch />
      </div>

      <Suspense fallback={<Skeleton className="w-48 h-7.5 rounded-full" />}>
        <SortSelect
          label="Sort bookmarks"
          paramName="order"
          options={ORDER_OPTIONS}
          defaultOption="recent"
        />
      </Suspense>
    </header>
  );
}

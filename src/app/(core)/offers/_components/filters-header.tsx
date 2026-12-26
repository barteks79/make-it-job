import { Suspense } from 'react';
import QuickFiltersProvider from '@/store/quick-filters';
import { getOffersView } from '@/lib/offers-view/get-offers-view';
import { jobTags } from '@/config/job-tags';

import { Skeleton } from '@/components/ui/skeleton';
import { FilterInput } from './filter-input';
import { PositionTag } from './position-tag';
import { SortingSelect } from './sorting-select';
import { ViewSwitch } from './view-switch';

export function FiltersHeader() {
  return (
    <header className="flex flex-col shrink-0 border-b">
      <QuickFiltersProvider>
        <div className="grid grid-cols-[1fr_auto] md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_auto] items-center gap-3 px-5 md:px-6 py-3.5">
          <h1 className="text-lg font-semibold tracking-tight">Offers</h1>

          <div className="flex row-start-2 col-span-2 md:row-start-1 md:col-start-2 md:justify-self-end w-full md:max-w-lg h-9 rounded-full bg-raised shadow-raised divide-x divide-border focus-within:ring-2 focus-within:ring-ring/60">
            <FilterInput variant="search" placeholder="Search job" />
            <FilterInput variant="location" placeholder="Search location" />
          </div>

          <ul className="flex col-span-2 gap-1.5 -mx-5 md:mx-0 px-5 md:px-px py-px overflow-x-auto scrollbar-none">
            {jobTags.map(tag => (
              <li key={tag}>
                <PositionTag tag={tag} />
              </li>
            ))}
          </ul>

          <div className="flex row-start-1 col-start-2 md:row-start-2 md:col-start-3 items-center gap-2">
            <Suspense fallback={<Skeleton className="w-17.5 h-7.5 rounded-full" />}>
              <SavedViewSwitch />
            </Suspense>

            <Suspense fallback={<Skeleton className="w-42 h-7.5 rounded-full" />}>
              <SortingSelect />
            </Suspense>
          </div>
        </div>
      </QuickFiltersProvider>
    </header>
  );
}

async function SavedViewSwitch() {
  return <ViewSwitch savedView={await getOffersView()} />;
}

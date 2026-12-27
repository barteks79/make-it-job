import { Suspense } from 'react';
import { useTranslations } from 'next-intl';
import { JOB_TAGS } from '@/config/job-tags';

import { Skeleton } from '@/components/ui/skeleton';
import { FilterInput } from './filter-input';
import { PositionTag } from './position-tag';
import { SavedViewSwitch } from './saved-view-switch';
import { SortingSelect } from './sorting-select';

export function FiltersHeader() {
  const t = useTranslations('Offers');

  return (
    <header className="flex flex-col shrink-0 border-b">
      <div className="grid grid-cols-[1fr_auto] md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_auto] items-center gap-3 px-5 md:px-6 py-3.5">
        <h1 className="text-lg font-semibold tracking-tight">{t('title')}</h1>

        <div className="flex row-start-2 col-span-2 md:row-start-1 md:col-start-2 md:justify-self-end w-full md:max-w-lg h-9 rounded-full bg-raised shadow-raised divide-x divide-border focus-within:ring-2 focus-within:ring-ring/60">
          <Suspense>
            <FilterInput variant="search" placeholder={t('search.job')} />
            <FilterInput variant="location" placeholder={t('search.location')} />
          </Suspense>
        </div>

        <ul className="flex col-span-2 gap-1.5 -mx-5 md:mx-0 px-5 md:px-px py-px overflow-x-auto scrollbar-none">
          {JOB_TAGS.map(tag => (
            <li key={tag}>
              <Suspense fallback={<Skeleton className="w-32 h-7.5 rounded-full" />}>
                <PositionTag tag={tag} />
              </Suspense>
            </li>
          ))}
        </ul>

        <div className="flex row-start-1 col-start-2 md:row-start-2 md:col-start-3 items-center gap-2">
          <SavedViewSwitch />

          <Suspense fallback={<Skeleton className="w-42 h-7.5 rounded-full" />}>
            <SortingSelect />
          </Suspense>
        </div>
      </div>
    </header>
  );
}

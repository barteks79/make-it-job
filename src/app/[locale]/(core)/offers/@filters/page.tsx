import { Suspense } from 'react';
import { useTranslations } from 'next-intl';
import { getFilterCategories } from '@/lib/post/get-filter-categories';
import { getAppliedFilters, type FilterSearchParams } from '@/lib/filter';
import SalaryInputsProvider from '@/store/salary-inputs';

import {
  FilterGroupContainer,
  FilterContainerSkeleton
} from './_components/filter-group-container';
import { SidebarSkeleton } from './_components/sidebar-skeleton';
import { FilterGroup } from './_components/filter-group';
import { SalaryInputs } from './_components/salary-inputs';
import { DateSelect } from './_components/date-select';
import { ApplySalaryButton } from './_components/apply-salary-button';
import { ClearFiltersButton } from './_components/clear-filters-button';

export default function SidebarView({ searchParams }: { searchParams: FilterSearchParams }) {
  const t = useTranslations('Offers');
  // Not awaited here, so the page shell can be prerendered
  const categories = getAppliedFilters(searchParams).then(getFilterCategories);

  return (
    <div className="hidden lg:block shrink-0 overflow-y-auto bg-sidebar border-r scrollbar-thin">
      <aside className="flex flex-col w-62">
        <Suspense fallback={<SidebarSkeleton />}>
          <SalaryInputsProvider>
            <section className="flex justify-between items-center h-14 pl-5 pr-3 border-b">
              <h2 className="text-sm font-semibold">{t('filters.title')}</h2>
              <ClearFiltersButton />
            </section>

            <section className="flex flex-col">
              <FilterGroup label={t('filters.date')}>
                <DateSelect />
              </FilterGroup>

              <Suspense fallback={<FilterContainerSkeleton />}>
                <FilterGroupContainer categoriesPromise={categories} />
              </Suspense>

              <FilterGroup label={t('filters.salary')}>
                <SalaryInputs />
                <ApplySalaryButton />
              </FilterGroup>
            </section>
          </SalaryInputsProvider>
        </Suspense>
      </aside>
    </div>
  );
}

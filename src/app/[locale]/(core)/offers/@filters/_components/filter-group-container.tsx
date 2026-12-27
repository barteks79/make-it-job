import { getTranslations } from 'next-intl/server';
import { useTranslations } from 'next-intl';
import { fallbackCategories } from '@/config/filter';
import { FilterGroup } from './filter-group';
import { FilterOption } from './filter-option';
import { type FilterCategoriesT } from '@/lib/post/get-filter-categories';

export async function FilterGroupContainer({
  categoriesPromise
}: {
  categoriesPromise: FilterCategoriesT;
}) {
  const t = await getTranslations('Offers');
  const categories = await categoriesPromise;

  return (
    <>
      <FilterGroup label={t('filters.jobType')}>
        <ul className="flex flex-col gap-0.5 -mx-2">
          {categories.jobType.map((option, idx) => (
            <FilterOption key={idx} group="jobType" option={option} />
          ))}
        </ul>
      </FilterGroup>

      <FilterGroup label={t('filters.workType')}>
        <ul className="flex flex-col gap-0.5 -mx-2">
          {categories.workType.map((option, idx) => (
            <FilterOption key={idx} group="workType" option={option} />
          ))}
        </ul>
      </FilterGroup>

      <FilterGroup label={t('filters.experience')}>
        <ul className="flex flex-col gap-0.5 -mx-2">
          {categories.experience.map((option, idx) => (
            <FilterOption key={idx} group="experience" option={option} />
          ))}
        </ul>
      </FilterGroup>

      <FilterGroup label={t('filters.language')}>
        <ul className="flex flex-col gap-0.5 -mx-2">
          {categories.language.map((option, idx) => (
            <FilterOption key={idx} group="language" option={option} />
          ))}
        </ul>
      </FilterGroup>
    </>
  );
}

export function FilterContainerSkeleton() {
  const t = useTranslations('Offers');

  return (
    <>
      <FilterGroup label={t('filters.jobType')}>
        <ul className="flex flex-col gap-0.5 -mx-2">
          {fallbackCategories.jobType.map((option, idx) => (
            <FilterOption key={idx} group="jobType" option={option} />
          ))}
        </ul>
      </FilterGroup>

      <FilterGroup label={t('filters.workType')}>
        <ul className="flex flex-col gap-0.5 -mx-2">
          {fallbackCategories.workType.map((option, idx) => (
            <FilterOption key={idx} group="workType" option={option} />
          ))}
        </ul>
      </FilterGroup>

      <FilterGroup label={t('filters.experience')}>
        <ul className="flex flex-col gap-0.5 -mx-2">
          {fallbackCategories.experience.map((option, idx) => (
            <FilterOption key={idx} group="experience" option={option} />
          ))}
        </ul>
      </FilterGroup>

      <FilterGroup label={t('filters.language')}>
        <ul className="flex flex-col gap-0.5 -mx-2">
          {fallbackCategories.language.map((option, idx) => (
            <FilterOption key={idx} group="language" option={option} />
          ))}
        </ul>
      </FilterGroup>
    </>
  );
}

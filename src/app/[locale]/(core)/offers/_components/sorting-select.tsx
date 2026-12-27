import { useTranslations } from 'next-intl';
import { SortSelect } from '@/components/custom/sort-select';

export function SortingSelect() {
  const t = useTranslations('Offers');

  return (
    <SortSelect
      label={t('sort.label')}
      paramName="sort"
      options={{
        latest: t('sort.latest'),
        relevance: t('sort.relevance'),
        'high-low': t('sort.high-low'),
        'low-high': t('sort.low-high')
      }}
      defaultOption="relevance"
    />
  );
}

import { SortSelect } from '@/components/custom/sort-select';

const SORT_OPTIONS = {
  latest: 'Latest',
  relevance: 'Relevance',
  'high-low': 'Highest salary',
  'low-high': 'Lowest salary'
} as const;

export function SortingSelect() {
  return (
    <SortSelect
      label="Sort offers"
      paramName="sort"
      options={SORT_OPTIONS}
      defaultOption="relevance"
    />
  );
}

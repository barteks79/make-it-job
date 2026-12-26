'use client';

import useOptimisticFilter from '@/hooks/use-optimistic-filter';

import {
  Select,
  SelectContent,
  SelectItem,
  SelectValue,
  SelectTrigger
} from '@/components/ui/select';

const SORT_OPTIONS = {
  latest: 'Latest',
  relevance: 'Relevance',
  'high-low': 'Highest salary',
  'low-high': 'Lowest salary'
} as const;

type SortOption = keyof typeof SORT_OPTIONS;

export function SortingSelect() {
  const [optimisticValue, setOptimisticValue] = useOptimisticFilter<SortOption>(
    'sort',
    'relevance'
  );

  return (
    <Select value={optimisticValue} onValueChange={setOptimisticValue}>
      <SelectTrigger
        aria-label="Sort offers"
        className="gap-0 py-0 pl-0 text-xs font-medium data-[size=sm]:h-7.5"
        size="sm"
      >
        <span className="flex items-center self-stretch pl-3 pr-2.5 mr-2.5 font-normal text-muted-foreground border-r">
          Sort by
        </span>
        <SelectValue />
        <span className="w-1.5" />
      </SelectTrigger>

      <SelectContent align="end">
        {Object.entries(SORT_OPTIONS).map(([value, label]) => (
          <SelectItem key={value} value={value}>
            {label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}

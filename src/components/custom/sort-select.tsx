'use client';

import { useTranslations } from 'next-intl';
import useOptimisticFilter from '@/hooks/use-optimistic-filter';

import {
  Select,
  SelectContent,
  SelectItem,
  SelectValue,
  SelectTrigger
} from '@/components/ui/select';

type SortSelectProps<T extends string> = {
  label: string;
  paramName: string;
  options: Readonly<Record<T, string>>;
  defaultOption: NoInfer<T>;
};

export function SortSelect<T extends string>({
  label,
  paramName,
  options,
  defaultOption
}: SortSelectProps<T>) {
  const t = useTranslations('Common');
  const [optimisticValue, setOptimisticValue] = useOptimisticFilter<T>(paramName, defaultOption);

  return (
    <Select value={optimisticValue} onValueChange={setOptimisticValue}>
      <SelectTrigger
        aria-label={label}
        className="gap-0 py-0 pl-0 text-xs font-medium data-[size=sm]:h-7.5"
        size="sm"
      >
        <span className="flex items-center self-stretch pl-3 pr-2.5 mr-2.5 font-normal text-muted-foreground border-r">
          {t('sortBy')}
        </span>
        <SelectValue />
        <span className="w-1.5" />
      </SelectTrigger>

      <SelectContent align="end">
        {Object.entries<string>(options).map(([value, optionLabel]) => (
          <SelectItem key={value} value={value}>
            {optionLabel}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}

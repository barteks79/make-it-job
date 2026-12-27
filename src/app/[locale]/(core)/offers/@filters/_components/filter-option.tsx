'use client';

import useOptimisticFilter from '@/hooks/use-optimistic-filter';
import slugify from 'slugify';
import { cn } from '@/lib/utils';

import { Checkbox } from '@/components/ui/checkbox';
import type { JobType, Experience, WorkType } from '@/types/job-post';
import { OptionLabel, type OptionLabelProps } from '@/components/custom/option-label';
import type { AppLocale } from '@/i18n/routing';

type FilterOptionProps = {
  group: 'jobType' | 'workType' | 'experience' | 'language';
  option: { type: JobType | Experience | WorkType | AppLocale; count: number };
};

export function FilterOption({ group, option }: FilterOptionProps) {
  const paramName = slugify(group === 'language' ? `lang-${option.type}` : option.type, {
    lower: true
  });
  const [optimisticValue, setOptimisticValue] = useOptimisticFilter<boolean>(paramName, false);
  const isEnabled = option.count > 0;
  const isChecked = !!optimisticValue;

  return (
    <li>
      <label
        className={cn(
          'flex items-center gap-2.5 h-7.5 px-2 rounded-lg text-sm transition-colors',
          isEnabled ? 'hover:bg-sidebar-accent/60 cursor-pointer' : 'text-muted-foreground',
          { 'font-medium bg-sidebar-accent hover:bg-sidebar-accent': isChecked }
        )}
      >
        <Checkbox
          disabled={!isEnabled}
          checked={isChecked}
          onCheckedChange={setOptimisticValue}
          className="cursor-pointer"
        />
        <span className="flex-1">
          <OptionLabel {...({ group, value: option.type } as OptionLabelProps)} />
        </span>
        <span className="text-xs text-muted-foreground tabular-nums">{option.count}</span>
      </label>
    </li>
  );
}

'use client';

import { useTranslations } from 'next-intl';
import useOptimisticFilter from '@/hooks/use-optimistic-filter';

import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem
} from '@/components/ui/select';

type DateSelectValue = 'anytime' | '3days' | 'week' | 'month';

export function DateSelect() {
  const t = useTranslations('Offers');
  const [optimisticValue, setOptimisticValue] = useOptimisticFilter<DateSelectValue>(
    'date',
    'anytime'
  );

  return (
    <Select value={optimisticValue} onValueChange={setOptimisticValue}>
      <SelectTrigger aria-label={t('filters.date')} className="w-full" size="sm">
        <SelectValue placeholder={t('filters.selectDate')} />
      </SelectTrigger>

      <SelectContent className="text-sm">
        <SelectItem value="anytime">{t('filters.anytime')}</SelectItem>
        <SelectItem value="3days">{t('filters.last3days')}</SelectItem>
        <SelectItem value="week">{t('filters.lastWeek')}</SelectItem>
        <SelectItem value="month">{t('filters.lastMonth')}</SelectItem>
      </SelectContent>
    </Select>
  );
}

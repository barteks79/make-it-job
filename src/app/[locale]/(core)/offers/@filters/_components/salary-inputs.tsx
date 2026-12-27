'use client';

import { useTranslations } from 'next-intl';
import { useSalaryInputs } from '@/store/salary-inputs';
import { Input } from '@/components/ui/input';

export function SalaryInputs() {
  const t = useTranslations('Offers');
  const { salaryMax, salaryMin, setSalaryMax, setSalaryMin } = useSalaryInputs();

  return (
    <div className="flex items-center gap-2">
      <Input
        value={salaryMin ?? ''}
        aria-label={t('filters.minSalary')}
        placeholder={t('filters.min')}
        type="number"
        className="h-8 md:text-sm tabular-nums"
        onChange={e => {
          const value = +e.target.value;
          setSalaryMin(value <= 0 ? undefined : value);
        }}
      />

      <Input
        value={salaryMax ?? ''}
        aria-label={t('filters.maxSalary')}
        placeholder={t('filters.max')}
        type="number"
        className="h-8 md:text-sm tabular-nums"
        onChange={e => {
          const value = +e.target.value;
          setSalaryMax(value <= 0 ? undefined : value);
        }}
      />
    </div>
  );
}

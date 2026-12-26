'use client';

import { useSalaryInputs } from '@/store/salary-inputs';
import { Input } from '@/components/ui/input';

export function SalaryInputs() {
  const { salaryMax, salaryMin, setSalaryMax, setSalaryMin } = useSalaryInputs();

  return (
    <div className="flex items-center gap-2">
      <Input
        value={salaryMin ?? ''}
        aria-label="Minimum salary"
        placeholder="Min"
        type="number"
        className="h-8 md:text-sm tabular-nums"
        onChange={e => {
          const value = +e.target.value;
          setSalaryMin(value <= 0 ? undefined : value);
        }}
      />

      <Input
        value={salaryMax ?? ''}
        aria-label="Maximum salary"
        placeholder="Max"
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

'use client';

import { useSearchParams } from 'next/navigation';
import { useTranslations } from 'next-intl';
import { useRouter, usePathname } from '@/i18n/navigation';
import { useSalaryInputs } from '@/store/salary-inputs';
import { Button } from '@/components/ui/button';
import { PAGE_PARAM } from '@/config/pagination';

export function ApplySalaryButton() {
  const t = useTranslations('Offers');
  const { salaryMin, salaryMax } = useSalaryInputs();
  const searchParams = useSearchParams();

  const minParam = searchParams.get('salary-min') ?? '';
  const maxParam = searchParams.get('salary-max') ?? '';

  const minDiffers = (salaryMin?.toString() ?? '') !== minParam;
  const maxDiffers = (salaryMax?.toString() ?? '') !== maxParam;
  const isRangeValid = salaryMin === undefined || salaryMax === undefined || salaryMin < salaryMax;

  const isEnabled = (minDiffers || maxDiffers) && isRangeValid;

  const pathname = usePathname();
  const router = useRouter();

  function handleApplySalaryFilters() {
    const params = new URLSearchParams(searchParams.toString());

    if (salaryMin) {
      params.set('salary-min', salaryMin.toString());
    } else {
      params.delete('salary-min');
    }

    if (salaryMax) {
      params.set('salary-max', salaryMax.toString());
    } else {
      params.delete('salary-max');
    }

    params.delete(PAGE_PARAM); // another list of offers starts from its first page
    router.push(`${pathname}?${params}`);
  }

  return (
    <Button
      disabled={!isEnabled}
      onClick={handleApplySalaryFilters}
      className="w-full mt-2 cursor-pointer"
      variant="outline"
      size="sm"
    >
      {t('filters.applyRange')}
    </Button>
  );
}

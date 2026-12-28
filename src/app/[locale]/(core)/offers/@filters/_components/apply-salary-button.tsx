'use client';

import { useSearchParams } from 'next/navigation';
import { useLocale, useTranslations } from 'next-intl';
import { useRouter, usePathname } from '@/i18n/navigation';
import { useSalaryInputs } from '@/store/salary-inputs';
import { Button } from '@/components/ui/button';
import { PAGE_PARAM } from '@/config/pagination';
import { parseSalaryParam, toSalaryParam } from '@/lib/salary';

export function ApplySalaryButton() {
  const t = useTranslations('Offers');
  const locale = useLocale();
  const { salaryMin, salaryMax } = useSalaryInputs();
  const searchParams = useSearchParams();

  const minDiffers = salaryMin !== parseSalaryParam(searchParams.get('salary-min'), locale);
  const maxDiffers = salaryMax !== parseSalaryParam(searchParams.get('salary-max'), locale);
  const isRangeValid = salaryMin === undefined || salaryMax === undefined || salaryMin < salaryMax;

  const isEnabled = (minDiffers || maxDiffers) && isRangeValid;

  const pathname = usePathname();
  const router = useRouter();

  function handleApplySalaryFilters() {
    const params = new URLSearchParams(searchParams.toString());

    if (salaryMin) {
      params.set('salary-min', toSalaryParam(salaryMin, locale));
    } else {
      params.delete('salary-min');
    }

    if (salaryMax) {
      params.set('salary-max', toSalaryParam(salaryMax, locale));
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

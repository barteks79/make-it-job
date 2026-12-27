'use client';

import { useSalaryInputs } from '@/store/salary-inputs';
import { useSearchParams } from 'next/navigation';
import { useTranslations } from 'next-intl';
import { usePathname, useRouter } from '@/i18n/navigation';
import { Button } from '@/components/ui/button';
import { PAGE_PARAM } from '@/config/pagination';

export function ClearFiltersButton() {
  const t = useTranslations('Offers');
  const { setSalaryMin, setSalaryMax } = useSalaryInputs();

  const pathname = usePathname();
  const searchParams = useSearchParams();
  const router = useRouter();

  const isEnabled = [...searchParams.keys()].some(param => param !== 'job' && param !== PAGE_PARAM);

  function handleClearFilters() {
    const selectedJobPost = searchParams.get('job');
    setSalaryMin(undefined);
    setSalaryMax(undefined);

    if (selectedJobPost) {
      return router.push(`${pathname}?job=${selectedJobPost}`);
    }
    router.push(`${pathname}`);
  }

  return (
    <Button
      disabled={!isEnabled}
      onClick={handleClearFilters}
      className="cursor-pointer"
      variant="ghost"
      size="sm"
    >
      {t('filters.clear')}
    </Button>
  );
}

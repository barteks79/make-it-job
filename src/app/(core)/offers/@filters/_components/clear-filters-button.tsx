'use client';

import { useSalaryInputs } from '@/store/salary-inputs';
import { useSearchParams, usePathname, useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';

export function ClearFiltersButton() {
  const { setSalaryMin, setSalaryMax } = useSalaryInputs();

  const pathname = usePathname();
  const searchParams = useSearchParams();
  const router = useRouter();

  const isJobSelected = searchParams.get('job') !== null;
  const isEnabled = isJobSelected ? searchParams.size > 1 : searchParams.size > 0;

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
      Clear
    </Button>
  );
}

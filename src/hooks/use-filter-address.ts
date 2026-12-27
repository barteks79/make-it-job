'use client';

import { useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import { usePathname, useRouter } from '@/i18n/navigation';
import { createFilterQuery } from '@/lib/utils';

type AddressOptions = { replace?: boolean; scroll?: boolean };

// The change that is still loading, shared by all filters
let pendingChange: { from: string; to: string } | undefined;

// Saves a filter in the address. A filter changed before the previous one has loaded is added to it
export function useFilterAddress() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const currentQuery = searchParams.toString();
  const currentAddress = `${pathname}?${currentQuery}`;

  useEffect(() => {
    pendingChange = undefined;
  }, [currentAddress]);

  function setFilter(
    name: string,
    value: string | undefined,
    { replace = false, scroll = true }: AddressOptions = {}
  ) {
    const query = pendingChange?.from === currentAddress ? pendingChange.to : currentQuery;
    const newQuery = createFilterQuery(new URLSearchParams(query), name, value);

    pendingChange = { from: currentAddress, to: newQuery };
    router[replace ? 'replace' : 'push'](`${pathname}?${newQuery}`, { scroll });
  }

  return { searchParams, setFilter };
}

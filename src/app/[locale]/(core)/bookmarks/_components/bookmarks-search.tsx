'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';
import { useDebouncedCallback } from '@/hooks/use-debounced-callback';
import useOptimisticFilter from '@/hooks/use-optimistic-filter';

import { SearchIcon } from 'lucide-react';
import { SearchField } from '@/components/custom/search-field';

const SEARCH_DELAY = 300;

export function BookmarksSearch() {
  const t = useTranslations('Bookmarks');
  const [query, setQuery] = useOptimisticFilter<string>('q', '');
  const [value, setValue] = useState(query);
  const debouncedQueryChange = useDebouncedCallback(setQuery, SEARCH_DELAY);

  function handleValueChange(newValue: string) {
    setValue(newValue);
    debouncedQueryChange(newValue);
  }

  return (
    <SearchField
      icon={SearchIcon}
      value={value}
      placeholder={t('search')}
      clearLabel={t('clearSearch')}
      onValueChange={handleValueChange}
    />
  );
}

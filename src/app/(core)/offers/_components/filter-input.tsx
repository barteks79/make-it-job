'use client';

import { useQuickFilters } from '@/store/quick-filters';
import { MapPinIcon, SearchIcon } from 'lucide-react';
import { SearchField } from '@/components/custom/search-field';

export function FilterInput({
  variant,
  placeholder
}: {
  variant: 'search' | 'location';
  placeholder: string;
}) {
  const { search, location, setSearch, setLocation } = useQuickFilters();

  const value = variant === 'search' ? search : location;
  const setValue = variant === 'search' ? setSearch : setLocation;

  return (
    <SearchField
      icon={variant === 'search' ? SearchIcon : MapPinIcon}
      value={value ?? ''}
      placeholder={placeholder}
      clearLabel={variant === 'search' ? 'Clear job search' : 'Clear location search'}
      onValueChange={newValue => setValue(newValue || undefined)}
    />
  );
}

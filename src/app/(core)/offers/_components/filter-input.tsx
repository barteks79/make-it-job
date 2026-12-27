'use client';

import { useTextFilter } from '@/hooks/use-text-filter';
import { MapPinIcon, SearchIcon } from 'lucide-react';
import { SearchField } from '@/components/custom/search-field';

export function FilterInput({
  variant,
  placeholder
}: {
  variant: 'search' | 'location';
  placeholder: string;
}) {
  const { value, setValue } = useTextFilter(variant === 'search' ? 'q' : 'location');

  return (
    <SearchField
      icon={variant === 'search' ? SearchIcon : MapPinIcon}
      value={value}
      placeholder={placeholder}
      clearLabel={variant === 'search' ? 'Clear job search' : 'Clear location search'}
      onValueChange={setValue}
    />
  );
}

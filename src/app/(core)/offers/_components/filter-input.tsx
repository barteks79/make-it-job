'use client';

import { useRef } from 'react';
import { useQuickFilters } from '@/store/quick-filters';
import { MapPinIcon, SearchIcon, XIcon } from 'lucide-react';

export function FilterInput({
  variant,
  placeholder
}: {
  variant: 'search' | 'location';
  placeholder: string;
}) {
  const { search, location, setSearch, setLocation } = useQuickFilters();
  const inputRef = useRef<HTMLInputElement>(null);

  const Icon = variant === 'search' ? SearchIcon : MapPinIcon;
  const value = variant === 'search' ? search : location;
  const setValue = variant === 'search' ? setSearch : setLocation;

  function handleClear() {
    setValue(undefined);
    inputRef.current?.focus();
  }

  return (
    <label className="flex flex-1 items-center gap-2 min-w-0 px-3.5 cursor-text">
      <Icon aria-hidden="true" className="size-4 shrink-0 text-muted-foreground" />

      <input
        ref={inputRef}
        value={value ?? ''}
        aria-label={placeholder}
        placeholder={placeholder}
        onChange={e => setValue(e.target.value || undefined)}
        className="flex-1 min-w-0 text-base md:text-sm bg-transparent outline-none placeholder:text-muted-foreground"
      />

      {value ? (
        <button
          type="button"
          aria-label={variant === 'search' ? 'Clear job search' : 'Clear location search'}
          onClick={handleClear}
          className="grid place-items-center size-5 -mr-1 rounded-full text-muted-foreground hover:text-foreground hover:bg-accent cursor-pointer"
        >
          <XIcon className="size-3.5" />
        </button>
      ) : undefined}
    </label>
  );
}

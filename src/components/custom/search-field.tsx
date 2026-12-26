'use client';

import { useRef } from 'react';
import { XIcon, type LucideIcon } from 'lucide-react';

type SearchFieldProps = {
  icon: LucideIcon;
  value: string;
  placeholder: string;
  clearLabel: string;
  onValueChange: (value: string) => void;
};

// Has no background of its own, so a few fields can share one pill
export function SearchField({
  icon: Icon,
  value,
  placeholder,
  clearLabel,
  onValueChange
}: SearchFieldProps) {
  const inputRef = useRef<HTMLInputElement>(null);

  function handleClear() {
    onValueChange('');
    inputRef.current?.focus();
  }

  return (
    <label className="flex flex-1 items-center gap-2 min-w-0 px-3.5 cursor-text">
      <Icon aria-hidden="true" className="size-4 shrink-0 text-muted-foreground" />

      <input
        ref={inputRef}
        value={value}
        aria-label={placeholder}
        placeholder={placeholder}
        onChange={e => onValueChange(e.target.value)}
        className="flex-1 min-w-0 text-base md:text-sm bg-transparent outline-none placeholder:text-muted-foreground"
      />

      {value ? (
        <button
          type="button"
          aria-label={clearLabel}
          onClick={handleClear}
          className="grid place-items-center size-5 -mr-1 rounded-full text-muted-foreground hover:text-foreground hover:bg-accent cursor-pointer"
        >
          <XIcon className="size-3.5" />
        </button>
      ) : undefined}
    </label>
  );
}

'use client';

import { useState } from 'react';
import { useDebouncedCallback } from '@/hooks/use-debounced-callback';
import { useFilterAddress } from '@/hooks/use-filter-address';

const TYPING_DELAY = 300;

// Text kept in the address, which is updated once the user stops typing
export function useTextFilter(paramName: string) {
  const { searchParams, setFilter } = useFilterAddress();
  const param = searchParams.get(paramName) ?? '';

  const [value, setValue] = useState(param);
  const [lastParam, setLastParam] = useState(param);
  const [sentValues, setSentValues] = useState<string[]>([]);

  // The address changed. Our own update must not overwrite newer typing,
  // any other one (Clear, a link, the back button) replaces the text
  if (param !== lastParam) {
    const sentIndex = sentValues.lastIndexOf(param);

    setLastParam(param);
    setSentValues(sentValues.slice(sentIndex + 1));
    if (sentIndex === -1) setValue(param);
  }

  const updateAddress = useDebouncedCallback((newValue: string) => {
    if (newValue === (sentValues.at(-1) ?? param)) return;

    setSentValues([...sentValues, newValue]);
    // Replaces the address, so the back button doesn't go through every typed text
    setFilter(paramName, newValue, { replace: true });
  }, TYPING_DELAY);

  function handleValueChange(newValue: string) {
    setValue(newValue);
    updateAddress(newValue.trim());
  }

  return { value, setValue: handleValueChange };
}

'use client';

import { useRef, useCallback, useEffect } from 'react';

export function useDebouncedCallback<T extends (...args: never[]) => void>(
  callback: T,
  delay: number
) {
  const timer = useRef<NodeJS.Timeout | null>(null);
  const latestCallback = useRef(callback);

  // The delayed call uses the newest callback, not the one from the moment of typing
  useEffect(() => {
    latestCallback.current = callback;
  }, [callback]);

  // No call after leaving the page
  useEffect(
    () => () => {
      if (timer.current) clearTimeout(timer.current);
    },
    []
  );

  const debouncedCallback = useCallback(
    (...args: Parameters<T>) => {
      if (timer.current) {
        clearTimeout(timer.current);
      }

      timer.current = setTimeout(() => {
        latestCallback.current(...args);
      }, delay);
    },
    [delay]
  );

  return debouncedCallback;
}

'use client';

import { startTransition, useEffect } from 'react';

type MarkAsReadProps = { id: string; markAsRead: (id: string) => Promise<void> };

// Runs in the browser, because rendering or prefetching a page must not change anything
export function MarkAsRead({ id, markAsRead }: MarkAsReadProps) {
  useEffect(() => {
    startTransition(() => markAsRead(id));
  }, [id, markAsRead]);

  return null;
}

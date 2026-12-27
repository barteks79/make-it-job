'use client';

import { startTransition, useEffect } from 'react';
import { markAsRead } from '../_actions/mark-as-read';

// Runs in the browser, because rendering or prefetching a page must not change anything
export function MarkAsRead({ conversationId }: { conversationId: string }) {
  useEffect(() => {
    startTransition(() => markAsRead(conversationId));
  }, [conversationId]);

  return null;
}

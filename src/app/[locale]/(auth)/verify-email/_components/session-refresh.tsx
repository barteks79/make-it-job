'use client';

import { useEffect } from 'react';
import { authClient } from '@/lib/auth/client';

// The browser keeps a copy of the session for a few minutes, still with the old email status
export function SessionRefresh() {
  const { refetch } = authClient.useSession();

  useEffect(() => {
    void refetch({ query: { disableCookieCache: true } });
  }, [refetch]);

  return null;
}

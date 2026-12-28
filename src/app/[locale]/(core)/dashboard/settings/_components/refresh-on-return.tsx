'use client';

import { useEffect } from 'react';
import { useRouter } from '@/i18n/navigation';
import { authClient } from '@/lib/auth/client';

// Links from emails open in another tab, so the status is read again after coming back to this one
export function RefreshOnReturn() {
  const { refetch } = authClient.useSession();
  const router = useRouter();

  useEffect(() => {
    function handleVisibilityChange() {
      if (document.visibilityState !== 'visible') return;

      router.refresh();
      void refetch({ query: { disableCookieCache: true } });
    }

    document.addEventListener('visibilitychange', handleVisibilityChange);
    return () => document.removeEventListener('visibilitychange', handleVisibilityChange);
  }, [refetch, router]);

  return null;
}

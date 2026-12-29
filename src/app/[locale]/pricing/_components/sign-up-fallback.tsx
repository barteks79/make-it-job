'use client';

import type { PropsWithChildren, ReactNode } from 'react';
import { authClient } from '@/lib/auth/client';

type SignUpFallbackProps = PropsWithChildren<{ skeleton: ReactNode }>;

// Shown while the server checks the session. After coming from another page the browser already
// knows that nobody is signed in, so it shows the final button (children) right away
export function SignUpFallback({ skeleton, children }: SignUpFallbackProps) {
  const { data: auth, isPending } = authClient.useSession();

  return isPending || auth ? skeleton : children;
}

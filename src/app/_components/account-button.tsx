'use client';

import { authClient } from '@/lib/auth/client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';

export function AccountButton() {
  const { data: auth } = authClient.useSession();

  return (
    <Button asChild size="lg">
      {auth ? (
        <Link href="/dashboard/profile">Complete your profile</Link>
      ) : (
        <Link href="/sign-up">Create account</Link>
      )}
    </Button>
  );
}

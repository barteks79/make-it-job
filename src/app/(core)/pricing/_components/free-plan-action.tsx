import { auth } from '@/lib/auth';

import { headers } from 'next/headers';
import { io } from 'next/cache';
import Link from 'next/link';

import { Button } from '@/components/ui/button';
import { CheckIcon } from 'lucide-react';

// Everyone with an account is on the free plan
export async function FreePlanAction() {
  await io(); // the session check depends on the current time
  const session = await auth.api.getSession({ headers: await headers() });

  return session ? (
    <Button variant="outline" className="w-full disabled:opacity-100" disabled>
      <CheckIcon />
      Current plan
    </Button>
  ) : (
    <Button asChild className="w-full">
      <Link href="/sign-up">Create an account</Link>
    </Button>
  );
}

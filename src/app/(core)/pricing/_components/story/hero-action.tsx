import { auth } from '@/lib/auth';

import { headers } from 'next/headers';
import { io } from 'next/cache';
import Link from 'next/link';

import { Button } from '@/components/ui/button';

export async function HeroAction() {
  await io(); // the session check depends on the current time
  const session = await auth.api.getSession({ headers: await headers() });

  return (
    <Button asChild size="lg">
      {session ? (
        <Link href="/offers">Browse offers</Link>
      ) : (
        <Link href="/sign-up">Create an account</Link>
      )}
    </Button>
  );
}

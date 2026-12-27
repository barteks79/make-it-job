import { Suspense } from 'react';
import { auth } from '@/lib/auth';
import { getPlanUsage } from '@/lib/plan/get-plan-usage';
import { headers } from 'next/headers';
import { unauthorized } from 'next/navigation';
import { io } from 'next/cache';

import { FormSections } from '../_components/form-section';
import { UsageSections } from './_components/usage-sections';
import { UsageSkeleton } from './_components/usage-skeleton';

export default function UsagePage() {
  return (
    <div className="flex flex-col gap-6 max-w-6xl pb-8">
      <header className="flex flex-col gap-1">
        <h1 className="text-3xl font-bold tracking-tight">Usage</h1>
        <p className="text-muted-foreground">Your plan and how much of it you have used.</p>
      </header>

      <FormSections>
        <Suspense fallback={<UsageSkeleton />}>
          <Usage />
        </Suspense>
      </FormSections>
    </div>
  );
}

async function Usage() {
  await io(); // the session and the monthly limit depend on the current time
  const data = await auth.api.getSession({ headers: await headers() });
  if (!data) unauthorized();

  return <UsageSections usage={await getPlanUsage(data.user.id)} />;
}

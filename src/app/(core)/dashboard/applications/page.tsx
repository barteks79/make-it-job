import { Suspense } from 'react';
import { auth } from '@/lib/auth';
import { getUserApplications } from '@/lib/application/get-user-applications';
import { headers } from 'next/headers';
import { unauthorized } from 'next/navigation';
import { io } from 'next/cache';

import { ApplicationsList } from './_components/applications-list';
import { ApplicationsSkeleton } from './_components/applications-skeleton';
import { NoApplications } from './_components/no-applications';
import { StatusTabs } from './_components/status-tabs';
import { APPLICATION_STATUSES } from '@/config/application-status';

type ApplicationsProps = { searchParams: Promise<{ status?: string }> };

export default function ApplicationsPage({ searchParams }: ApplicationsProps) {
  return (
    <div className="flex flex-col gap-5 pb-8">
      <div className="flex flex-col gap-1">
        <h1 className="text-3xl font-bold tracking-tight">Applications</h1>
        <p className="text-muted-foreground">Offers you applied to and their status.</p>
      </div>

      <Suspense fallback={<ApplicationsSkeleton />}>
        <StatusTabs />
        <Applications searchParams={searchParams} />
      </Suspense>
    </div>
  );
}

async function Applications({ searchParams }: ApplicationsProps) {
  await io(); // the session and the relative dates depend on the current time
  const data = await auth.api.getSession({ headers: await headers() });
  if (!data) unauthorized();

  const search = await searchParams;
  const status = APPLICATION_STATUSES.find(value => value.toLowerCase() === search.status);
  const applications = await getUserApplications({ userId: data.user.id, status });

  return applications.length > 0 ? (
    <ApplicationsList applications={applications} />
  ) : (
    <NoApplications status={status} />
  );
}

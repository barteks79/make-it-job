import { Suspense } from 'react';
import { auth } from '@/lib/auth';
import { getPlanUsage } from '@/lib/plan/get-plan-usage';
import { headers } from 'next/headers';
import { unauthorized } from 'next/navigation';
import { io } from 'next/cache';
import { useTranslations } from 'next-intl';

import { Toaster } from '@/components/ui/sonner';
import { createPageMetadata } from '@/lib/page-metadata';
import { FormSections } from '../_components/form-section';
import { UpgradePanel } from '../_components/upgrade-panel';
import { UsageSections } from './_components/usage-sections';
import { UsageSkeleton } from './_components/usage-skeleton';
import { getLocale } from 'next-intl/server';

// The browser shows a visited page again without loading it, for 5 minutes. Only the user changes
// it, and saving anything clears what the browser keeps
export const unstable_dynamicStaleTime = 300;

export const generateMetadata = createPageMetadata({
  title: 'Usage.title',
  description: 'Usage.text'
});

export default function UsagePage() {
  const t = useTranslations('Usage');

  return (
    <div className="flex flex-col gap-6 max-w-6xl pb-8">
      <header className="flex flex-col gap-1">
        <h1 className="text-3xl font-bold tracking-tight">{t('title')}</h1>
        <p className="text-muted-foreground">{t('text')}</p>
      </header>

      <Suspense
        fallback={
          <FormSections>
            <UsageSkeleton />
          </FormSections>
        }
      >
        <Usage />
      </Suspense>

      <Toaster position="top-center" />
    </div>
  );
}

async function Usage() {
  await io(); // the session and the monthly limit depend on the current time
  const data = await auth.api.getSession({ headers: await headers() });
  if (!data) unauthorized();

  const usage = await getPlanUsage(data.user.id, await getLocale());

  return (
    <>
      <UpgradePanel plan={usage.plan} jobPosts={usage.jobPosts} />
      <FormSections>
        <UsageSections usage={usage} />
      </FormSections>
    </>
  );
}

import { Suspense } from 'react';
import { auth } from '@/lib/auth';
import { getCompanyUsage } from '@/lib/company/get-company-usage';
import { headers } from 'next/headers';
import { Link } from '@/i18n/navigation';
import { unauthorized } from 'next/navigation';
import { io } from 'next/cache';
import { getTranslations } from 'next-intl/server';
import { useTranslations } from 'next-intl';
import { PlusIcon } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Toaster } from '@/components/ui/sonner';
import { createPageMetadata } from '@/lib/page-metadata';
import { CompaniesList, CompaniesListSkeleton } from './_components/companies-list';
import { MoreCompanies } from './_components/more-companies';
import { NoCompanies } from './_components/no-companies';

// The browser shows a visited page again without loading it, for 5 minutes. Only the user changes
// it, and saving anything clears what the browser keeps
export const unstable_dynamicStaleTime = 300;

export const generateMetadata = createPageMetadata({
  title: 'MyCompanies.title',
  description: 'MyCompanies.text'
});

export default function MyCompaniesPage() {
  const t = useTranslations('MyCompanies');

  return (
    <div className="flex flex-col flex-1 gap-6 max-w-6xl pb-8">
      <header className="flex flex-col gap-1">
        <h1 className="text-3xl font-bold tracking-tight">{t('title')}</h1>
        <p className="text-muted-foreground">{t('text')}</p>
      </header>

      <Suspense fallback={<CompaniesListSkeleton />}>
        <MyCompanies />
      </Suspense>

      <Toaster position="top-center" />
    </div>
  );
}

async function MyCompanies() {
  const t = await getTranslations('MyCompanies');
  await io(); // reading the session checks the current time
  const data = await auth.api.getSession({ headers: await headers() });
  if (!data) unauthorized();

  const usage = await getCompanyUsage(data.user.id);
  const { companies, limit, canAddCompany } = usage;

  if (companies.length === 0) return <NoCompanies />;

  return (
    <>
      <section className="flex flex-col gap-3">
        <div className="flex flex-wrap justify-between items-center gap-3 min-h-9">
          <h2 className="font-semibold tracking-tight">
            {companies.length > limit
              ? t('overLimit', { used: companies.length, limit })
              : t('used', { used: companies.length, limit })}
          </h2>

          {canAddCompany ? (
            <Button asChild>
              <Link href="/dashboard/my-companies/new">
                <PlusIcon />
                {t('add')}
              </Link>
            </Button>
          ) : undefined}
        </div>

        <CompaniesList usage={usage} />
      </section>

      {canAddCompany ? undefined : <MoreCompanies plan={usage.plan} />}
    </>
  );
}

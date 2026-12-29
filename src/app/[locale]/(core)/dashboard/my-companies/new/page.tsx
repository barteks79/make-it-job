import { Suspense } from 'react';
import { auth } from '@/lib/auth';
import { getCompanyUsage } from '@/lib/company/get-company-usage';
import { headers } from 'next/headers';
import { Link } from '@/i18n/navigation';
import { unauthorized } from 'next/navigation';
import { io } from 'next/cache';
import { getTranslations } from 'next-intl/server';
import { useTranslations } from 'next-intl';

import { Button } from '@/components/ui/button';
import { Toaster } from '@/components/ui/sonner';
import { createPageMetadata } from '@/lib/page-metadata';
import { CompanyForm } from '../../_components/company-form';
import { CompanyFormSkeleton } from '../../_components/company-form-skeleton';
import { MoreCompanies } from '../_components/more-companies';
import { addCompany } from '../_actions/add-company';

// The browser shows a visited page again without loading it, for 5 minutes. Only the user changes
// it, and saving anything clears what the browser keeps
export const unstable_dynamicStaleTime = 300;

export const generateMetadata = createPageMetadata({
  title: 'MyCompanies.new.title',
  description: 'MyCompanies.new.text'
});

export default function NewCompanyPage() {
  const t = useTranslations('MyCompanies');

  return (
    <div className="flex flex-col gap-6 max-w-6xl pb-8">
      <header className="flex flex-col gap-1">
        <h1 className="text-3xl font-bold tracking-tight">{t('new.title')}</h1>
        <p className="text-muted-foreground">{t('new.text')}</p>
      </header>

      <Suspense fallback={<CompanyFormSkeleton />}>
        <NewCompany />
      </Suspense>

      <Toaster position="top-center" />
    </div>
  );
}

async function NewCompany() {
  const t = await getTranslations('MyCompanies');
  await io(); // reading the session checks the current time
  const data = await auth.api.getSession({ headers: await headers() });
  if (!data) unauthorized();

  const { plan, companies, canAddCompany } = await getCompanyUsage(data.user.id);
  if (!canAddCompany) return <MoreCompanies plan={plan} />;

  // Next.js keeps the form of a hidden page, the key clears it after a company is added
  return (
    <CompanyForm
      key={companies.length}
      saveCompany={addCompany.bind(null, 'companies')}
      labels={{ submit: t('new.submit'), pending: t('new.pending'), error: t('new.error') }}
      footer={
        <Button asChild variant="ghost">
          <Link href="/dashboard/my-companies">{t('cancel')}</Link>
        </Button>
      }
    />
  );
}

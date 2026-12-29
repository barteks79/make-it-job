import { Suspense } from 'react';
import { auth } from '@/lib/auth';
import { getOwnedCompanies } from '@/lib/company/get-owned-companies';
import { headers } from 'next/headers';
import { Link } from '@/i18n/navigation';
import { unauthorized } from 'next/navigation';
import { io } from 'next/cache';
import { getTranslations } from 'next-intl/server';
import { useTranslations } from 'next-intl';

import { Button } from '@/components/ui/button';
import { createPageMetadata } from '@/lib/page-metadata';
import { CompanyForm } from '../../_components/company-form';
import { CompanyFormSkeleton } from '../../_components/company-form-skeleton';
import { CompanyNotFound } from '../_components/company-not-found';
import { saveCompany } from '../_actions/save-company';

type EditCompanyProps = { params: Promise<{ companyId: string }> };

// The browser shows a visited page again without loading it, for 5 minutes. Only the user changes
// it, and saving anything clears what the browser keeps
export const unstable_dynamicStaleTime = 300;

export const generateMetadata = createPageMetadata({
  title: 'MyCompanies.edit.title',
  description: 'MyCompanies.edit.text'
});

export default function EditCompanyPage({ params }: EditCompanyProps) {
  const t = useTranslations('MyCompanies');

  return (
    <div className="flex flex-col gap-6 pb-8">
      <header className="flex flex-col gap-1">
        <h1 className="text-3xl font-bold tracking-tight">{t('edit.title')}</h1>
        <p className="text-muted-foreground">{t('edit.text')}</p>
      </header>

      <Suspense fallback={<CompanyFormSkeleton />}>
        <EditCompany params={params} />
      </Suspense>
    </div>
  );
}

async function EditCompany({ params }: EditCompanyProps) {
  const t = await getTranslations('MyCompanies');
  await io(); // reading the session checks the current time
  const data = await auth.api.getSession({ headers: await headers() });
  if (!data) unauthorized();

  const { companyId } = await params;
  const companies = await getOwnedCompanies(data.user.id);
  const company = companies.find(({ id }) => id === companyId);
  if (!company) return <CompanyNotFound />;

  // Next.js keeps the form of a hidden page, the key brings back the saved values after a change
  return (
    <CompanyForm
      key={company.updatedAt.getTime()}
      company={company}
      saveCompany={saveCompany.bind(null, companyId)}
      labels={{ submit: t('edit.submit'), pending: t('edit.pending'), error: t('edit.error') }}
      footer={
        <Button asChild variant="ghost">
          <Link href="/dashboard/my-companies">{t('cancel')}</Link>
        </Button>
      }
    />
  );
}

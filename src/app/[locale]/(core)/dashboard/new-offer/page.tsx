import { Suspense } from 'react';
import { auth } from '@/lib/auth';
import { getCompanyUsage } from '@/lib/company/get-company-usage';
import { getPlanUsage } from '@/lib/plan/get-plan-usage';
import { headers } from 'next/headers';
import { unauthorized } from 'next/navigation';
import { io } from 'next/cache';
import { getLocale, getTranslations } from 'next-intl/server';
import { useTranslations } from 'next-intl';

import { Toaster } from '@/components/ui/sonner';
import { createPageMetadata } from '@/lib/page-metadata';
import { FirstCompany } from './_components/first-company';
import { LimitReached } from './_components/limit-reached';
import { OfferForm } from '../_components/offer-form';
import { OfferFormSkeleton } from '../_components/offer-form-skeleton';
import { postOffer } from './_actions/post-offer';

// The browser shows a visited page again without loading it, for 5 minutes. Only the user changes
// it, and saving anything clears what the browser keeps
export const unstable_dynamicStaleTime = 300;

export const generateMetadata = createPageMetadata({
  title: 'OfferForm.new.title',
  description: 'OfferForm.new.text'
});

export default function NewOfferPage() {
  const t = useTranslations('OfferForm');

  return (
    <div className="flex flex-col gap-6 pb-8">
      <header className="flex flex-col gap-1">
        <h1 className="text-3xl font-bold tracking-tight">{t('new.title')}</h1>
        <p className="text-muted-foreground">{t('new.text')}</p>
      </header>

      <Suspense fallback={<OfferFormSkeleton />}>
        <NewOffer />
      </Suspense>

      <Toaster position="top-center" />
    </div>
  );
}

async function NewOffer() {
  const t = await getTranslations('OfferForm');
  await io(); // the session and the monthly limit depend on the current time
  const data = await auth.api.getSession({ headers: await headers() });
  if (!data) unauthorized();

  const [{ plan, jobPosts }, { activeCompanies }] = await Promise.all([
    getPlanUsage(data.user.id, await getLocale()),
    getCompanyUsage(data.user.id)
  ]);

  if (jobPosts.remaining === 0) return <LimitReached plan={plan} jobPosts={jobPosts} />;

  if (activeCompanies.length === 0) return <FirstCompany />;

  // Next.js keeps the form of a hidden page, the key clears it after an offer is posted
  return (
    <OfferForm
      key={jobPosts.offers[0]?.id}
      companies={activeCompanies}
      saveOffer={postOffer}
      labels={{ submit: t('new.submit'), pending: t('new.pending'), error: t('new.error') }}
      footer={
        <p className="text-sm text-muted-foreground text-pretty">
          {t('new.left', { remaining: jobPosts.remaining, limit: jobPosts.limit })}
        </p>
      }
    />
  );
}

import { Suspense } from 'react';
import { auth } from '@/lib/auth';
import { getOwnedCompanies } from '@/lib/company/get-owned-companies';
import { getPlanUsage } from '@/lib/plan/get-plan-usage';
import { headers } from 'next/headers';
import { unauthorized } from 'next/navigation';
import { io } from 'next/cache';

import { Toaster } from '@/components/ui/sonner';
import { LimitReached } from './_components/limit-reached';
import { OfferForm } from '../_components/offer-form';
import { OfferFormSkeleton } from '../_components/offer-form-skeleton';
import { postOffer } from './_actions/post-offer';
import { pluralizeJobPosts } from '@/lib/plan/format-usage';

export default function NewOfferPage() {
  return (
    <div className="flex flex-col gap-6 pb-8">
      <header className="flex flex-col gap-1">
        <h1 className="text-3xl font-bold tracking-tight">New offer</h1>
        <p className="text-muted-foreground">Candidates see it as soon as you post it.</p>
      </header>

      <Suspense fallback={<OfferFormSkeleton />}>
        <NewOffer />
      </Suspense>

      <Toaster position="top-center" />
    </div>
  );
}

async function NewOffer() {
  await io(); // the session and the monthly limit depend on the current time
  const data = await auth.api.getSession({ headers: await headers() });
  if (!data) unauthorized();

  const [{ plan, jobPosts }, [company]] = await Promise.all([
    getPlanUsage(data.user.id),
    getOwnedCompanies(data.user.id)
  ]);

  if (jobPosts.remaining === 0) return <LimitReached plan={plan} jobPosts={jobPosts} />;

  // Next.js keeps the form of a hidden page, the key clears it after an offer is posted
  return (
    <OfferForm
      key={jobPosts.offers[0]?.id}
      companyName={company?.name}
      saveOffer={postOffer}
      labels={{ submit: 'Post offer', pending: 'Posting...', error: 'Offer not posted' }}
      footer={
        <p className="text-sm text-muted-foreground text-pretty">
          {jobPosts.remaining} of {pluralizeJobPosts(jobPosts.limit)} left
        </p>
      }
    />
  );
}

import { Suspense } from 'react';
import { auth } from '@/lib/auth';
import { getOwnedOffer } from '@/lib/hiring/get-owned-offer';
import { headers } from 'next/headers';
import Link from 'next/link';
import { unauthorized } from 'next/navigation';
import { io } from 'next/cache';

import { Button } from '@/components/ui/button';
import { OfferForm } from '../../../_components/offer-form';
import { OfferFormSkeleton } from '../../../_components/offer-form-skeleton';
import { OfferNotFound } from '../../_components/offer-not-found';
import { updateOffer } from './_actions/update-offer';
import type { JobPost } from '@/db/schema';
import type { TOfferInput } from '@/types/offer-schema';

type EditOfferProps = { params: Promise<{ offerId: string }> };

export default function EditOfferPage({ params }: EditOfferProps) {
  return (
    <div className="flex flex-col gap-6 pb-8">
      <header className="flex flex-col gap-1">
        <h1 className="text-3xl font-bold tracking-tight">Edit offer</h1>
        <p className="text-muted-foreground">Candidates see the changes as soon as you save them.</p>
      </header>

      <Suspense fallback={<OfferFormSkeleton />}>
        <EditOffer params={params} />
      </Suspense>
    </div>
  );
}

async function EditOffer({ params }: EditOfferProps) {
  await io(); // reading the session checks the current time
  const data = await auth.api.getSession({ headers: await headers() });
  if (!data) unauthorized();

  const { offerId } = await params;
  const offer = await getOwnedOffer({ offerId, userId: data.user.id });
  if (!offer) return <OfferNotFound />;

  // Next.js keeps the form of a hidden page, the key brings back the saved values after a change
  return (
    <OfferForm
      key={offer.post.updatedAt.getTime()}
      companyName={offer.companyName}
      savedOffer={createFormValues(offer.post)}
      saveOffer={updateOffer.bind(null, offerId)}
      labels={{ submit: 'Save changes', pending: 'Saving...', error: 'Changes not saved' }}
      footer={
        <Button asChild variant="ghost">
          <Link href={`/dashboard/my-offers/${offerId}`}>Cancel</Link>
        </Button>
      }
    />
  );
}

function createFormValues(post: JobPost): TOfferInput {
  const { position, experience, jobType, workType, description, tags } = post;

  return {
    position,
    experience,
    jobType,
    workType,
    description,
    tags,
    location: post.location ?? '',
    salary: String(post.salary),
    information: post.information.join('\n'),
    requirements: post.requirements.join('\n'),
    companyName: '',
    companyDescription: ''
  };
}

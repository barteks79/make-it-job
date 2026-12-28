import { Suspense } from 'react';
import { auth } from '@/lib/auth';
import { getOwnedOffer } from '@/lib/hiring/get-owned-offer';
import { headers } from 'next/headers';
import { Link } from '@/i18n/navigation';
import { unauthorized } from 'next/navigation';
import { io } from 'next/cache';
import { getLocale, getTranslations } from 'next-intl/server';
import { useTranslations } from 'next-intl';

import { Button } from '@/components/ui/button';
import { OfferForm } from '../../../_components/offer-form';
import { OfferFormSkeleton } from '../../../_components/offer-form-skeleton';
import { OfferNotFound } from '../../_components/offer-not-found';
import { EMPTY_TEXTS } from '@/config/offer-form';
import { toLocalSalary } from '@/lib/salary';
import { updateOffer } from './_actions/update-offer';
import type { OwnedOffer } from '@/lib/hiring/get-owned-offers';
import type { JobPost, PostTranslation } from '@/db/schema';
import type { TOfferInput, TOfferTextsInput } from '@/types/offer-schema';
import type { AppLocale } from '@/i18n/routing';

type EditOfferProps = { params: Promise<{ offerId: string }> };

export default function EditOfferPage({ params }: EditOfferProps) {
  const t = useTranslations('OfferForm');

  return (
    <div className="flex flex-col gap-6 pb-8">
      <header className="flex flex-col gap-1">
        <h1 className="text-3xl font-bold tracking-tight">{t('edit.title')}</h1>
        <p className="text-muted-foreground">{t('edit.text')}</p>
      </header>

      <Suspense fallback={<OfferFormSkeleton />}>
        <EditOffer params={params} />
      </Suspense>
    </div>
  );
}

async function EditOffer({ params }: EditOfferProps) {
  const t = await getTranslations('OfferForm');
  await io(); // reading the session checks the current time
  const data = await auth.api.getSession({ headers: await headers() });
  if (!data) unauthorized();

  const { offerId } = await params;
  const offer = await getOwnedOffer({ offerId, userId: data.user.id });
  if (!offer) return <OfferNotFound />;

  // An offer stays with its company, because candidates have applied to it
  const company = { id: offer.post.companyId, name: offer.companyName, logo: offer.companyLogo };

  // Next.js keeps the form of a hidden page, the key brings back the saved values after a change
  return (
    <OfferForm
      key={offer.post.updatedAt.getTime()}
      companies={[company]}
      savedOffer={createFormValues(offer, await getLocale())}
      saveOffer={updateOffer.bind(null, offerId)}
      labels={{ submit: t('edit.submit'), pending: t('edit.pending'), error: t('edit.error') }}
      footer={
        <Button asChild variant="ghost">
          <Link href={`/dashboard/my-offers/${offerId}`}>{t('edit.cancel')}</Link>
        </Button>
      }
    />
  );
}

function createFormValues({ post }: OwnedOffer, locale: AppLocale): TOfferInput {
  const { experience, jobType, workType, tags, language, translation } = post;

  return {
    companyId: post.companyId,
    languages: translation ? [language, translation.language] : [language],
    texts: {
      ...EMPTY_TEXTS,
      [language]: createTextValues(post),
      ...(translation ? { [translation.language]: createTextValues(translation) } : {})
    },
    experience,
    jobType,
    workType,
    tags,
    location: post.location ?? '',
    salary: String(toLocalSalary(post.salary, locale)),
    salaryLanguage: locale
  };
}

function createTextValues(texts: JobPost | PostTranslation): TOfferTextsInput {
  return {
    position: texts.position,
    description: texts.description,
    information: texts.information.join('\n'),
    requirements: texts.requirements.join('\n')
  };
}

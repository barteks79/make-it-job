import { useLocale, useTranslations } from 'next-intl';
import type { OwnedOffer } from '@/lib/hiring/get-owned-offers';
import { Link } from '@/i18n/navigation';
import { MessageSquareIcon } from 'lucide-react';

import { Skeleton } from '@/components/ui/skeleton';
import { CompanyMark } from '@/components/custom/company-mark';
import { RelativeDate } from '@/components/custom/relative-date';
import { OfferMenu } from './offer-menu';
import { OfferState } from './offer-state';
import { cn } from '@/lib/utils';
import { OptionLabel } from '@/components/custom/option-label';
import { localizePost } from '@/lib/post/localize-post';

export function OffersList({ offers }: { offers: OwnedOffer[] }) {
  return (
    <ul className="@container flex flex-col rounded-xl bg-card shadow-raised divide-y divide-border">
      {offers.map(offer => (
        <OffersListItem key={offer.post.id} offer={offer} />
      ))}
    </ul>
  );
}

function OffersListItem({ offer }: { offer: OwnedOffer }) {
  const t = useTranslations('MyOffers');
  const { companyName, companyLogo, views, applications, pending, unreadReplies } = offer;
  const post = localizePost(offer.post, useLocale());
  const isClosed = Boolean(post.closedAt);

  return (
    <li className="relative flex flex-col @3xl:flex-row @3xl:items-center gap-3.5 @3xl:gap-6 px-4 md:px-5 py-4 first:rounded-t-xl last:rounded-b-xl transition-colors hover:bg-accent/50">
      <div className="flex flex-1 items-center gap-3 min-w-0 pr-10 @3xl:pr-0">
        <CompanyMark name={companyName} logo={companyLogo} className="size-10" />

        <div className="flex flex-col min-w-0">
          <div className="flex items-center gap-2.5">
            <h3 className="text-sm font-medium truncate">
              {/* The link covers the whole row */}
              <Link
                href={`/dashboard/my-offers/${post.id}`}
                className="outline-none after:absolute after:inset-0 after:rounded-[inherit] focus-visible:after:ring-2 focus-visible:after:ring-ring/60"
              >
                {post.position}
              </Link>
            </h3>
            <OfferState isClosed={isClosed} />
          </div>

          <p className="text-sm text-muted-foreground truncate">
            {companyName} · <OptionLabel group="workType" value={post.workType} /> · {t('posted')}{' '}
            <RelativeDate date={post.createdAt} />
          </p>
        </div>
      </div>

      {unreadReplies > 0 ? (
        <p className="flex items-center gap-1.5 text-xs font-medium">
          <MessageSquareIcon aria-hidden className="size-3.5 text-primary dark:text-ring" />{' '}
          {t('newReplies', { count: unreadReplies })}
        </p>
      ) : undefined}

      <dl className="grid grid-cols-3 @3xl:w-72 gap-3">
        <OfferNumber label={t('numbers.views')} value={views} />
        <OfferNumber label={t('numbers.applications')} value={applications} />
        <OfferNumber label={t('numbers.pending')} value={pending} isHighlighted={pending > 0} />
      </dl>

      <OfferMenu
        offerId={post.id}
        position={post.position}
        isClosed={isClosed}
        className="absolute top-4 right-4 z-10 @3xl:relative @3xl:inset-auto"
      />
    </li>
  );
}

type OfferNumberProps = { label: string; value: number; isHighlighted?: boolean };

function OfferNumber({ label, value, isHighlighted }: OfferNumberProps) {
  return (
    <div className="flex flex-col-reverse">
      <dt className="text-xs text-muted-foreground">{label}</dt>
      <dd
        className={cn(
          'text-sm font-medium tabular-nums',
          isHighlighted ? 'text-amber-800 dark:text-amber-200' : undefined
        )}
      >
        {value}
      </dd>
    </div>
  );
}

export function OffersListSkeleton() {
  return (
    <ul className="flex flex-col rounded-xl bg-card shadow-raised divide-y divide-border">
      {Array.from({ length: 3 }).map((_, idx) => (
        <li key={idx} className="flex justify-between items-center gap-6 px-4 md:px-5 py-4">
          <div className="flex flex-1 items-center gap-3 min-w-0">
            <Skeleton className="size-10 shrink-0" />
            <div className="flex flex-col flex-1 gap-2 min-w-0">
              <Skeleton className="w-44 max-w-full h-4" />
              <Skeleton className="w-60 max-w-full h-3.5" />
            </div>
          </div>
          <Skeleton className="w-40 h-8 max-md:hidden" />
        </li>
      ))}
    </ul>
  );
}

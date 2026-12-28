import { useFormatter, useTranslations } from 'next-intl';

import { Card } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { CompanyMark } from '@/components/custom/company-mark';
import { RelativeDate } from '@/components/custom/relative-date';
import { BookmarkButton } from './bookmark-button';
import { DetailsButton } from './details-button';
import { ExperienceLevel } from './experience-level';
import { JobTagBadge, JobTypeBadge } from './job-tag-badge';
import { OfferButton } from './offer-button';
import { type OfferItemProps } from './offer-item';
import { OfferLanguage } from './offer-language';

export function JobPostCard({
  post,
  company,
  isSignedIn,
  isBookmarked,
  isApplied,
  isOwn,
  detailsClassName
}: OfferItemProps) {
  const t = useTranslations('Offers');
  const format = useFormatter();

  return (
    <Card className="relative gap-0 h-full py-0 overflow-hidden transition-colors xl:not-has-[[aria-current=true]]:hover:bg-accent/30 has-[[aria-current=true]]:bg-accent/50 has-[[aria-current=true]]:ring-1 has-[[aria-current=true]]:ring-ring">
      <article className="flex flex-col flex-1">
        <header className="flex items-center gap-3 p-4 pb-3.5">
          <CompanyMark name={company.name} logo={company.image} className="size-10" />

          <div className="flex flex-col flex-1 min-w-0">
            <div className="flex items-center gap-2">
              <h2 className="text-sm font-medium truncate">{post.position}</h2>
              <OfferLanguage language={post.language} />
            </div>
            <p className="text-sm text-muted-foreground truncate">{company.name}</p>
          </div>

          {isSignedIn ? (
            <BookmarkButton
              postId={post.id}
              isBookmarked={isBookmarked}
              className="relative z-10 self-start"
            />
          ) : undefined}
        </header>

        <div className="flex flex-col flex-1 gap-3.5 px-4 pb-4">
          <p className="text-sm text-muted-foreground text-pretty line-clamp-3">
            {post.description}
          </p>

          <ul className="flex flex-wrap gap-1.5 mt-auto">
            <JobTypeBadge type={post.workType} />
            <JobTypeBadge type={post.jobType} />
            {post.tags.map(tag => (
              <JobTagBadge key={tag}>{tag}</JobTagBadge>
            ))}
          </ul>
        </div>

        <dl className="grid grid-cols-[1fr_1fr_auto] border-t divide-x divide-border">
          <CardFact label={t('columns.salary')}>
            <span className="font-medium tabular-nums">{format.number(post.salary, 'salary')}</span>
          </CardFact>
          <CardFact label={t('columns.experience')}>
            <ExperienceLevel experience={post.experience} />
          </CardFact>
          <CardFact label={t('columns.posted')}>
            <RelativeDate date={post.createdAt} />
          </CardFact>
        </dl>

        <footer className="flex gap-2 p-3 border-t">
          <DetailsButton postId={post.id} className={detailsClassName} />
          <OfferButton
            size="sm"
            className="relative z-10 flex-1"
            post={post}
            company={company}
            isApplied={isApplied}
            isOwn={isOwn}
            isSignedIn={isSignedIn}
          />
        </footer>
      </article>
    </Card>
  );
}

function CardFact({ label, children }: React.PropsWithChildren<{ label: string }>) {
  return (
    <div className="flex flex-col gap-0.5 px-3 first:pl-4 last:pr-4 py-2.5">
      <dt className="text-xs text-muted-foreground">{label}</dt>
      <dd className="text-sm whitespace-nowrap">{children}</dd>
    </div>
  );
}

export function JobPostCardSkeleton() {
  return (
    <Card className="gap-0 h-full py-0">
      <div className="flex items-center gap-3 p-4 pb-3.5">
        <Skeleton className="size-10 rounded-lg" /> {/* company mark */}
        <div className="flex flex-col gap-1.5">
          <Skeleton className="w-36 h-3.5" /> {/* job title */}
          <Skeleton className="w-20 h-3.5" /> {/* company name */}
        </div>
      </div>

      <div className="flex flex-col gap-3.5 px-4 pb-4">
        <Skeleton className="w-full h-9" /> {/* description */}
        <div className="flex flex-wrap gap-1.5">
          <Skeleton className="w-16 h-5 rounded-full" /> {/* tags */}
          <Skeleton className="w-18 h-5 rounded-full" />
          <Skeleton className="w-20 h-5 rounded-full" />
          <Skeleton className="w-14 h-5 rounded-full" />
        </div>
      </div>

      <div className="grid grid-cols-[1fr_1fr_auto] border-t divide-x divide-border">
        {Array.from({ length: 3 }).map((_, idx) => (
          <div key={idx} className="flex flex-col gap-1.5 px-3 first:pl-4 last:pr-4 py-3">
            <Skeleton className="w-10 h-3" />
            <Skeleton className="w-14 h-3.5" />
          </div>
        ))}
      </div>

      <div className="flex gap-2 p-3 border-t">
        <Skeleton className="flex-1 h-7.5 rounded-full" />
        <Skeleton className="flex-1 h-7.5 rounded-full" />
      </div>
    </Card>
  );
}

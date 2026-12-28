import { cn } from '@/lib/utils';

import { Skeleton } from '@/components/ui/skeleton';
import { CompanyMark } from '@/components/custom/company-mark';
import { RelativeDate } from '@/components/custom/relative-date';
import { BookmarkButton } from './bookmark-button';
import { DetailsButton } from './details-button';
import { ExperienceLevel } from './experience-level';
import { JobTagBadge, JobTypeBadge } from './job-tag-badge';
import { OfferButton } from './offer-button';
import { OFFER_ROW_GRID } from './offers-list-header';
import { type OfferItemProps } from './offer-item';
import { useFormatter } from 'next-intl';
import { OfferLanguage } from './offer-language';

const VISIBLE_TAGS = 2;

export function JobPostRow({
  post,
  company,
  isSignedIn,
  isBookmarked,
  isApplied,
  isOwn,
  detailsClassName
}: OfferItemProps) {
  const format = useFormatter();
  const hiddenTags = post.tags.slice(VISIBLE_TAGS);

  return (
    <article
      className={cn(
        'relative flex flex-col gap-3.5 px-5 md:px-6 py-4 @min-[40rem]:py-3.5 transition-colors xl:not-has-[[aria-current=true]]:hover:bg-accent/50 has-[[aria-current=true]]:bg-accent',
        OFFER_ROW_GRID
      )}
    >
      <header className="flex items-center gap-3 min-w-0">
        <CompanyMark name={company.name} logo={company.image} />

        <div className="flex flex-col flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <h2 className="text-sm font-medium truncate">{post.position}</h2>
            <OfferLanguage language={post.language} />
          </div>
          <p className="text-sm text-muted-foreground truncate">
            {company.name}
            <span className="hidden @min-[40rem]:inline"> · {post.description}</span>
          </p>
        </div>

        <span className="text-xs text-muted-foreground @min-[40rem]:hidden">
          <RelativeDate date={post.createdAt} />
        </span>
      </header>

      <p className="text-sm text-muted-foreground @min-[40rem]:hidden">{post.description}</p>

      <ul className="flex flex-wrap gap-1.5">
        <JobTypeBadge type={post.workType} />
        <JobTypeBadge
          type={post.jobType}
          className="@min-[40rem]:hidden @min-[52.5rem]:flex"
        />
      </ul>

      <div className="flex justify-between items-center @min-[40rem]:contents">
        <ExperienceLevel
          experience={post.experience}
          className="@min-[40rem]:hidden @min-[52.5rem]:inline-flex"
        />

        <ul className="hidden items-center gap-1.5 min-w-0 @min-[75rem]:flex">
          {post.tags.slice(0, VISIBLE_TAGS).map(tag => (
            <JobTagBadge key={tag}>{tag}</JobTagBadge>
          ))}

          {hiddenTags.length > 0 ? (
            <li
              title={hiddenTags.join(', ')}
              className="relative z-10 text-xs text-muted-foreground tabular-nums"
            >
              +{hiddenTags.length}
            </li>
          ) : undefined}
        </ul>

        <p className="text-sm font-medium text-right tabular-nums">{format.number(post.salary, 'salary')}</p>
      </div>

      <p className="hidden text-sm text-muted-foreground whitespace-nowrap @min-[59rem]:block">
        <RelativeDate date={post.createdAt} />
      </p>

      <footer className="flex justify-end items-center gap-2 @min-[40rem]:w-52">
        {isSignedIn ? (
          <BookmarkButton
            postId={post.id}
            isBookmarked={isBookmarked}
            className="relative z-10 order-last @min-[40rem]:order-first"
          />
        ) : undefined}

        <DetailsButton
          postId={post.id}
          className={cn('@min-[40rem]:flex-none', detailsClassName)}
        />

        <OfferButton
          size="sm"
          className="relative z-10 flex-1 @min-[40rem]:flex-none @min-[40rem]:min-w-17 @min-[40rem]:[&_svg]:hidden"
          post={post}
          company={company}
          isApplied={isApplied}
          isOwn={isOwn}
          isSignedIn={isSignedIn}
        />
      </footer>
    </article>
  );
}

export function JobPostRowSkeleton() {
  return (
    <div
      className={cn(
        'flex flex-col gap-3.5 px-5 md:px-6 py-4 @min-[40rem]:py-3.5',
        OFFER_ROW_GRID
      )}
    >
      <div className="flex items-center gap-3">
        <Skeleton className="size-9 rounded-lg" /> {/* company mark */}
        <div className="flex flex-col gap-1.5">
          <Skeleton className="w-36 h-3.5" /> {/* job title */}
          <Skeleton className="w-20 h-3.5" /> {/* company name */}
        </div>
      </div>

      <div className="flex gap-1.5">
        <Skeleton className="w-16 h-5 rounded-full" /> {/* work type */}
        <Skeleton className="w-18 h-5 rounded-full @min-[40rem]:hidden @min-[52.5rem]:block" /> {/* job type */}
      </div>

      <Skeleton className="w-16 h-3.5 @min-[40rem]:hidden @min-[52.5rem]:block" /> {/* experience */}
      <Skeleton className="hidden w-32 h-5 rounded-full @min-[75rem]:block" /> {/* stack */}
      <Skeleton className="w-14 h-3.5 @min-[40rem]:justify-self-end" /> {/* salary */}
      <Skeleton className="hidden w-16 h-3.5 @min-[59rem]:block" /> {/* post date */}

      <div className="flex justify-end gap-2 @min-[40rem]:w-52">
        <Skeleton className="flex-1 h-7.5 rounded-full @min-[40rem]:flex-none @min-[40rem]:w-16" />
        <Skeleton className="flex-1 h-7.5 rounded-full @min-[40rem]:flex-none @min-[40rem]:w-17" />
      </div>
    </div>
  );
}

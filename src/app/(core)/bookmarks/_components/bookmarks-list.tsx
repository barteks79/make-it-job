'use client';

import { useOptimistic } from 'react';
import { type GetUserBookmarks } from '@/lib/bookmark/get-user-bookmarks';

import { CompanyMark } from '@/components/custom/company-mark';
import { ApplyButton } from '../../offers/_components/job-card/apply-button';
import { BookmarkButton } from '../../offers/_components/job-card/bookmark-button';
import { JobTypeBadge } from '../../offers/_components/job-card/job-tag-badge';
import { createRelativeDate, formatSalary } from '@/lib/utils';

type BookmarkListItemProps = {
  bookmark: Awaited<GetUserBookmarks>[number];
  isApplied: boolean;
  onRemove: (postId: string) => void;
};

function BookmarkListItem({ bookmark, isApplied, onRemove }: BookmarkListItemProps) {
  const { post, company } = bookmark;

  return (
    <li className="flex flex-col md:flex-row md:items-center gap-3.5 md:gap-5 px-4 md:px-5 py-3.5">
      <div className="flex flex-1 items-center gap-3 min-w-0">
        <CompanyMark name={company.name} />

        <div className="flex flex-col min-w-0">
          <h2 className="text-sm font-medium truncate">{post.position}</h2>
          <p className="text-sm text-muted-foreground truncate">
            {company.name} · {post.description}
          </p>
        </div>
      </div>

      <ul className="flex gap-1.5">
        <JobTypeBadge type={post.workType} />
        <JobTypeBadge type={post.jobType} />
      </ul>

      <p className="hidden w-20 text-sm text-muted-foreground lg:block">
        {createRelativeDate(new Date(post.createdAt))}
      </p>

      <div className="flex justify-between items-center gap-5">
        <p className="text-sm font-medium tabular-nums md:w-18 md:text-right">
          {formatSalary(post.salary)}
        </p>

        <div className="flex items-center gap-2">
          <BookmarkButton
            updatedParentUI={() => onRemove(post.id)}
            postId={post.id}
            isBookmarked={true}
          />
          <ApplyButton
            size="sm"
            className="w-21"
            post={post}
            company={company}
            isApplied={isApplied}
            isSignedIn
          />
        </div>
      </div>
    </li>
  );
}

export function BookmarksList({
  bookmarks,
  appliedPostIds
}: {
  bookmarks: Awaited<GetUserBookmarks>;
  appliedPostIds: string[];
}) {
  const [optimisticBookmarks, setOptimisticBookmarks] =
    useOptimistic<Awaited<GetUserBookmarks>>(bookmarks);

  const handleRemoveUIBookmark = (postId: string) => {
    setOptimisticBookmarks(prev => prev.filter(bookmark => bookmark.post.id !== postId));
  };

  return optimisticBookmarks.length > 0 ? (
    <ul className="flex flex-col mt-1 rounded-xl bg-card shadow-raised divide-y divide-border">
      {optimisticBookmarks.map(row => (
        <BookmarkListItem
          key={row.post.id}
          bookmark={row}
          isApplied={appliedPostIds.includes(row.post.id)}
          onRemove={handleRemoveUIBookmark}
        />
      ))}
    </ul>
  ) : (
    <p className="mt-10 text-center text-sm text-muted-foreground">
      Nothing here yet. Save an offer to find it here later.
    </p>
  );
}

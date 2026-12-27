'use client';

import useOptimisticFilter from '@/hooks/use-optimistic-filter';
import slugify from 'slugify';
import { cn } from '@/lib/utils';
import type { JobTag } from '@/config/job-tags';

export function PositionTag({ tag }: { tag: JobTag }) {
  const paramName = slugify(tag, { lower: true });
  const [optimisticValue, setOptimisticValue] = useOptimisticFilter<boolean>(paramName, false);
  const isActive = !!optimisticValue;

  return (
    <button
      type="button"
      aria-pressed={isActive}
      onClick={() => setOptimisticValue(!isActive)}
      className={cn(
        'h-7.5 px-3 rounded-full text-xs font-medium text-muted-foreground whitespace-nowrap shadow-raised transition-colors outline-none hover:text-foreground hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring/60 cursor-pointer',
        {
          'text-primary-foreground bg-primary shadow-cta hover:text-primary-foreground hover:bg-primary/90':
            isActive
        }
      )}
    >
      {tag}
    </button>
  );
}

'use client';

import { useQuickFilters, type JobTag } from '@/store/quick-filters';
import { cn } from '@/lib/utils';

export function PositionTag({ tag }: { tag: JobTag }) {
  const { activeJobTags, toggleJobTag } = useQuickFilters();
  const isActive = activeJobTags.includes(tag);

  return (
    <button
      type="button"
      aria-pressed={isActive}
      onClick={() => toggleJobTag(tag)}
      className={cn(
        'h-7.5 px-3 rounded-full text-xs font-medium text-muted-foreground whitespace-nowrap shadow-raised transition-colors outline-none hover:text-foreground hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring/60 cursor-pointer',
        { 'text-primary-foreground bg-primary shadow-cta hover:text-primary-foreground hover:bg-primary/90': isActive }
      )}
    >
      {tag}
    </button>
  );
}

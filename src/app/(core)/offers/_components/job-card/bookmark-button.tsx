'use client';

import { useOptimistic, startTransition } from 'react';
import { toggleBookmark } from '@/lib/bookmark/toggle-bookmark';

import { Button } from '@/components/ui/button';
import { BookmarkIcon } from 'lucide-react';
import { cn } from '@/lib/utils';

export function BookmarkButton({
  postId,
  isBookmarked = true,
  updatedParentUI,
  className,
  ...props
}: {
  postId: string;
  isBookmarked: boolean;
  updatedParentUI?: () => void;
  className?: string;
} & React.ComponentProps<typeof Button>) {
  const [optimisticBookmarked, setOptimisticBookmarked] = useOptimistic<boolean>(isBookmarked);

  const handleToggleBookmark = async () => {
    startTransition(() => {
      setOptimisticBookmarked(prev => !prev);
      // Middleware call to update UI in parent component
      if (updatedParentUI) updatedParentUI();
    });

    await toggleBookmark({ postId, isDelete: isBookmarked });
  };

  return (
    <Button
      {...props}
      aria-label="Save offer"
      aria-pressed={optimisticBookmarked}
      variant="outline"
      size="icon"
      onClick={handleToggleBookmark}
      className={cn('size-7.5 cursor-pointer', className)}
    >
      <BookmarkIcon
        className={cn('size-3.5 pointer-events-none text-muted-foreground', {
          'fill-foreground text-foreground': optimisticBookmarked
        })}
      />
    </Button>
  );
}

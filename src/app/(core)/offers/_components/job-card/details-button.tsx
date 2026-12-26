'use client';

import useOptimisticFilter from '@/hooks/use-optimistic-filter';
import { Button } from '@/components/ui/button';

// On screens with the details panel the button covers the whole row
export function DetailsButton({ postId }: { postId: string }) {
  const [selectedJobId, setOptimisticJobId] = useOptimisticFilter<string>('job', '');

  return (
    <Button
      aria-current={selectedJobId === postId}
      onClick={() => setOptimisticJobId(postId)}
      className="flex-1 cursor-pointer @min-[40rem]:flex-none xl:after:absolute xl:after:inset-0"
      variant="outline"
      size="sm"
    >
      Details
    </Button>
  );
}

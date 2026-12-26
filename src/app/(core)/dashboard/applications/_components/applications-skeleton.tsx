import { Skeleton } from '@/components/ui/skeleton';

export function ApplicationsSkeleton() {
  return (
    <>
      <Skeleton className="w-full h-9 rounded-lg sm:w-75" /> {/* status tabs */}

      <ul className="flex flex-col rounded-xl bg-card shadow-raised divide-y divide-border">
        {Array.from({ length: 3 }).map((_, idx) => (
          <li key={idx} className="flex justify-between items-center gap-5 px-4 md:px-5 py-3.5">
            <div className="flex items-center gap-3">
              <Skeleton className="size-9 rounded-lg" />
              <div className="flex flex-col gap-1.5">
                <Skeleton className="w-36 h-3.5" />
                <Skeleton className="w-28 h-3.5" />
              </div>
            </div>

            <Skeleton className="w-16 h-5 rounded-full" />
          </li>
        ))}
      </ul>
    </>
  );
}

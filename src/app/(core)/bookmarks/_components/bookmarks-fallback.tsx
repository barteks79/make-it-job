import { Skeleton } from '@/components/ui/skeleton';

export function BookmarksFallback() {
  return (
    <ul className="flex flex-col mt-1 rounded-xl bg-card shadow-raised divide-y divide-border">
      {Array.from({ length: 3 }).map((_, idx) => (
        <li key={idx} className="flex justify-between items-center gap-5 px-4 md:px-5 py-3.5">
          <div className="flex items-center gap-3">
            <Skeleton className="size-9 rounded-lg" />
            <div className="flex flex-col gap-1.5">
              <Skeleton className="w-36 h-3.5" />
              <Skeleton className="w-52 h-3.5" />
            </div>
          </div>

          <Skeleton className="w-14 h-7.5 rounded-full" />
        </li>
      ))}
    </ul>
  );
}

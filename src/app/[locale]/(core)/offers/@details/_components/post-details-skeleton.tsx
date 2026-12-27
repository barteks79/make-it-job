import { Skeleton } from '@/components/ui/skeleton';

const LINE_WIDTHS: Readonly<string[]> = ['w-10/12', 'w-8/12', 'w-11/12', 'w-7/12', 'w-9/12'];

export function PostDetailsSkeleton() {
  return (
    <>
      <header className="flex flex-col gap-4 py-5">
        <div className="flex items-center gap-3.5">
          <Skeleton className="size-12 rounded-xl" />
          <div className="flex flex-col gap-2">
            <Skeleton className="w-40 h-4.5" />
            <Skeleton className="w-20 h-3.5" />
          </div>
        </div>
        <Skeleton className="w-full h-10" />
        <Skeleton className="w-full h-9 rounded-full" /> {/* apply button */}
      </header>

      <section className="flex flex-col py-2 -mx-5 px-5 border-y">
        {Array.from({ length: 6 }).map((_, idx) => (
          <div key={idx} className="flex justify-between items-center h-9">
            <Skeleton className="w-24 h-3.5" />
            <Skeleton className="w-16 h-3.5" />
          </div>
        ))}
      </section>

      {Array.from({ length: 2 }).map((_, idx) => (
        <section
          key={idx}
          className="flex flex-col gap-2.5 py-5 -mx-5 px-5 border-b last:border-none"
        >
          <Skeleton className="w-28 h-4" />
          {LINE_WIDTHS.map(width => (
            <Skeleton key={width} className={`${width} h-3.5`} />
          ))}
        </section>
      ))}
    </>
  );
}

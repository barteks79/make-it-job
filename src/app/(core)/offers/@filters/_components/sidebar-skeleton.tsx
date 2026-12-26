import { Skeleton } from '@/components/ui/skeleton';

export function SidebarSkeleton() {
  return (
    <>
      <section className="flex justify-between items-center px-7 py-4 border-b">
        <h3 className="text-foreground font-semibold tracking-tight">Filters</h3>
      </section>

      <section className="flex flex-col gap-6 px-7 py-4">
        {Array.from({ length: 5 }).map((_, idx) => (
          <div key={idx} className="flex flex-col gap-2.5">
            <Skeleton className="w-24 h-4" />
            <Skeleton className="w-full h-8" />
          </div>
        ))}
      </section>
    </>
  );
}

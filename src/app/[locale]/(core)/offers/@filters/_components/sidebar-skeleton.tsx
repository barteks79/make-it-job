import { useTranslations } from 'next-intl';
import { Skeleton } from '@/components/ui/skeleton';

export function SidebarSkeleton() {
  const t = useTranslations('Offers');

  return (
    <>
      <section className="flex justify-between items-center h-14 pl-5 pr-3 border-b">
        <h2 className="text-sm font-semibold">{t('filters.title')}</h2>
      </section>

      <section className="flex flex-col gap-6 px-5 py-4">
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

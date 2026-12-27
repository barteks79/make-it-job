import { useTranslations } from 'next-intl';
import type { DayActivity } from '@/lib/hiring/get-offer-activity';
import { Skeleton } from '@/components/ui/skeleton';
import { ActivityChart } from './activity-chart';

export type Statistic = { label: string; value: string | number; hint: string };

type ActivityPanelProps = { statistics: Statistic[]; activity: DayActivity[] };

// The numbers of one or all offers above the chart of the last days
export function ActivityPanel({ statistics, activity }: ActivityPanelProps) {
  const t = useTranslations('MyOffers');

  return (
    <section
      aria-label={t('statistics')}
      className="@container flex flex-col rounded-xl bg-card shadow-raised overflow-hidden"
    >
      {/* The gaps show the background, which makes the lines between the numbers */}
      <dl className="grid grid-cols-2 @2xl:grid-cols-4 gap-[0.5px] border-b bg-border">
        {statistics.map(({ label, value, hint }) => (
          <div key={label} className="flex flex-col gap-0.5 px-4 @2xl:px-5 py-4 bg-card">
            <dt className="text-sm text-muted-foreground">{label}</dt>
            <dd className="flex flex-col gap-0.5">
              <span className="text-2xl font-semibold tracking-tight">{value}</span>
              <span className="text-xs text-muted-foreground">{hint}</span>
            </dd>
          </div>
        ))}
      </dl>

      <ActivityChart activity={activity} />
    </section>
  );
}

export function ActivityPanelSkeleton() {
  return (
    <div className="@container flex flex-col rounded-xl bg-card shadow-raised">
      <div className="grid grid-cols-2 @2xl:grid-cols-4 border-b">
        {Array.from({ length: 4 }).map((_, idx) => (
          <div key={idx} className="flex flex-col gap-2 px-4 @2xl:px-5 py-4">
            <Skeleton className="w-20 h-4" />
            <Skeleton className="w-12 h-7" />
            <Skeleton className="w-28 h-3.5" />
          </div>
        ))}
      </div>

      <div className="px-4 @2xl:px-5 py-4">
        <Skeleton className="h-55 rounded-lg" />
      </div>
    </div>
  );
}

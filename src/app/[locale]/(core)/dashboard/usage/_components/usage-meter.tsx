import { useTranslations } from 'next-intl';
import { UsageBadge } from '../../_components/usage-badge';
import { USAGE_TONES, type UsageStatus } from '@/config/usage-status';
import { cn } from '@/lib/utils';

type UsageMeterProps = { label: string; used: number; limit: number; status: UsageStatus };

export function UsageMeter({ label, used, limit, status }: UsageMeterProps) {
  const t = useTranslations('Usage');
  const percentage = Math.min((used / limit) * 100, 100);

  return (
    <div className="flex flex-col gap-2.5">
      <div className="flex justify-between items-center gap-4">
        <p className="flex items-baseline gap-1.5">
          <span
            className={cn(
              'text-2xl font-semibold tracking-tight tabular-nums',
              USAGE_TONES[status].text
            )}
          >
            {used}
          </span>
          <span className="text-sm text-muted-foreground tabular-nums">
            {t('meter.ofLimit', { limit })}
          </span>
        </p>

        <UsageBadge status={status} />
      </div>

      <div
        role="meter"
        aria-label={label}
        aria-valuenow={Math.min(used, limit)}
        aria-valuemin={0}
        aria-valuemax={limit}
        aria-valuetext={t('meter.value', { used, limit })}
        className={cn('h-2 rounded-full', USAGE_TONES[status].track)}
      >
        <div
          className={cn(
            'h-full rounded-full',
            USAGE_TONES[status].bar,
            used > 0 ? 'min-w-2' : undefined
          )}
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
}

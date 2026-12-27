import { cn } from '@/lib/utils';

type UsageMeterProps = { label: string; used: number; limit: number };

export function UsageMeter({ label, used, limit }: UsageMeterProps) {
  const percentage = Math.min((used / limit) * 100, 100);

  return (
    <div className="flex flex-col gap-2.5">
      <p className="flex items-baseline gap-1.5">
        <span className="text-2xl font-semibold tracking-tight tabular-nums">{used}</span>
        <span className="text-sm text-muted-foreground tabular-nums">of {limit} used</span>
      </p>

      <div
        role="meter"
        aria-label={label}
        aria-valuenow={Math.min(used, limit)}
        aria-valuemin={0}
        aria-valuemax={limit}
        aria-valuetext={`${used} of ${limit} used`}
        className="h-2 rounded-full bg-primary/15 dark:bg-primary/25"
      >
        <div
          className={cn('h-full rounded-full bg-primary', used > 0 ? 'min-w-2' : undefined)}
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
}

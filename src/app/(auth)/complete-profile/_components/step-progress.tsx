import { cn } from '@/lib/utils';

export function StepProgress({ current, total }: { current: number; total: number }) {
  return (
    <div className="flex flex-col gap-2.5">
      <div aria-hidden className="flex gap-1.5">
        {Array.from({ length: total }, (_, index) => (
          <span key={index} className="flex-1 h-1 rounded-full bg-accent overflow-hidden">
            <span
              className={cn(
                'block h-full rounded-full bg-primary origin-left transition-transform duration-500 ease-out motion-reduce:transition-none',
                index < current ? 'scale-x-100' : 'scale-x-0'
              )}
            />
          </span>
        ))}
      </div>

      <p className="text-sm text-muted-foreground tabular-nums">
        Step {current} of {total}
      </p>
    </div>
  );
}

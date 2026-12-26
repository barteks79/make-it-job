import { Skeleton } from '@/components/ui/skeleton';

export function SummaryBar({ children }: React.PropsWithChildren) {
  return (
    <ul className="flex shrink-0 h-11 text-xs bg-background border-t divide-x divide-border">
      {children}
    </ul>
  );
}

export function SummaryItem({
  label,
  className = 'flex',
  children
}: React.PropsWithChildren<{ label: string; className?: string }>) {
  return (
    <li className={`${className} flex-1 items-center gap-1.5 px-5 md:px-6 whitespace-nowrap`}>
      <span className="font-medium tabular-nums">{children}</span>
      <span className="text-muted-foreground">{label}</span>
    </li>
  );
}

export function SummaryBarSkeleton() {
  return (
    <SummaryBar>
      {Array.from({ length: 2 }).map((_, idx) => (
        <li key={idx} className="flex flex-1 items-center px-5 md:px-6">
          <Skeleton className="w-28 h-3.5" />
        </li>
      ))}
    </SummaryBar>
  );
}

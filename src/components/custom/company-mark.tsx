import { cn } from '@/lib/utils';

// Stands in for the company logo until companies can upload one
export function CompanyMark({ name, className }: { name: string; className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        'grid place-items-center size-9 shrink-0 rounded-lg text-sm font-semibold text-foreground bg-raised shadow-raised select-none',
        className
      )}
    >
      {name.charAt(0).toUpperCase()}
    </span>
  );
}

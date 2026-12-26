import { CheckIcon, MinusIcon } from 'lucide-react';

export function FeatureValue({ value }: { value: boolean | string }) {
  if (typeof value === 'string') return <span className="font-medium tabular-nums">{value}</span>;

  const Icon = value ? CheckIcon : MinusIcon;

  return (
    <>
      <Icon
        aria-hidden
        className={
          value
            ? 'inline-block size-4 text-emerald-600 dark:text-emerald-400'
            : 'inline-block size-4 text-muted-foreground/50'
        }
      />
      <span className="sr-only">{value ? 'Included' : 'Not included'}</span>
    </>
  );
}

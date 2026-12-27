import { useTranslations } from 'next-intl';
import type { PlanFeatureValue } from '@/config/pricing';
import { CheckIcon, MinusIcon } from 'lucide-react';

export function FeatureValue({ value }: { value: PlanFeatureValue }) {
  const t = useTranslations('Plans');
  if (typeof value === 'object')
    return (
      <span className="font-medium tabular-nums">
        {t(`limits.${value.key}`, 'count' in value ? { count: value.count } : {})}
      </span>
    );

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
      <span className="sr-only">{value ? t('included') : t('notIncluded')}</span>
    </>
  );
}

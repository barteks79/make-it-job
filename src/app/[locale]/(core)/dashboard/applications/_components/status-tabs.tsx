'use client';

import useOptimisticFilter from '@/hooks/use-optimistic-filter';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { APPLICATION_STATUSES } from '@/config/application-status';
import { cn } from '@/lib/utils';
import { useTranslations } from 'next-intl';

type StatusTabsProps = { className?: string; scroll?: boolean };

export function StatusTabs({ className, scroll }: StatusTabsProps) {
  const t = useTranslations('Options');
  const [status, setStatus] = useOptimisticFilter<string>('status', 'all', { scroll });

  return (
    <Tabs value={status} onValueChange={setStatus}>
      <TabsList className={cn('w-full sm:w-fit', className)}>
        <TabsTrigger className="px-3 cursor-pointer" value="all">
          {t('all')}
        </TabsTrigger>

        {APPLICATION_STATUSES.map(value => (
          <TabsTrigger key={value} className="px-3 cursor-pointer" value={value.toLowerCase()}>
            {t(`status.${value}`)}
          </TabsTrigger>
        ))}
      </TabsList>
    </Tabs>
  );
}

'use client';

import useOptimisticFilter from '@/hooks/use-optimistic-filter';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { APPLICATION_STATUSES } from '@/config/application-status';

export function StatusTabs() {
  const [status, setStatus] = useOptimisticFilter<string>('status', 'all');

  return (
    <Tabs value={status} onValueChange={setStatus}>
      <TabsList className="w-full sm:w-fit">
        <TabsTrigger className="px-3 cursor-pointer" value="all">
          All
        </TabsTrigger>

        {APPLICATION_STATUSES.map(value => (
          <TabsTrigger key={value} className="px-3 cursor-pointer" value={value.toLowerCase()}>
            {value}
          </TabsTrigger>
        ))}
      </TabsList>
    </Tabs>
  );
}

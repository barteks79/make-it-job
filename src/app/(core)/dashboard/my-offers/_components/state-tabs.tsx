'use client';

import useOptimisticFilter from '@/hooks/use-optimistic-filter';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { OFFER_STATES } from '@/config/hiring';

export function StateTabs() {
  const [state, setState] = useOptimisticFilter<string>('state', 'all', { scroll: false });

  return (
    <Tabs value={state} onValueChange={setState}>
      <TabsList>
        {OFFER_STATES.map(({ value, label }) => (
          <TabsTrigger key={value} className="px-3 cursor-pointer" value={value}>
            {label}
          </TabsTrigger>
        ))}
      </TabsList>
    </Tabs>
  );
}

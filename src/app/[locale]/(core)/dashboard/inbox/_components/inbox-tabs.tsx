'use client';

import { useTranslations } from 'next-intl';
import useOptimisticFilter from '@/hooks/use-optimistic-filter';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';

export function InboxTabs({ unreadCount }: { unreadCount: number }) {
  const t = useTranslations('Inbox');
  const [filter, setFilter] = useOptimisticFilter<string>('filter', 'all');

  return (
    <Tabs value={filter} onValueChange={setFilter} className="shrink-0 p-3 border-b">
      <TabsList className="w-full">
        <TabsTrigger className="cursor-pointer" value="all">
          {t('tabs.all')}
        </TabsTrigger>
        <TabsTrigger className="cursor-pointer" value="unread">
          {t('tabs.unread')}
          {unreadCount > 0 ? (
            <span className="grid place-items-center min-w-4.5 h-4.5 px-1 text-2xs tabular-nums rounded-full bg-primary text-primary-foreground">
              {unreadCount}
            </span>
          ) : undefined}
        </TabsTrigger>
      </TabsList>
    </Tabs>
  );
}

import { Suspense } from 'react';
import { useTranslations } from 'next-intl';

import { InboxPanes, type InboxSearchParams } from './_components/inbox-panes';
import { InboxSkeleton } from './_components/skeletons';
import { createPageMetadata } from '@/lib/page-metadata';

// The browser shows a visited page again without loading it, for 1 minute. Short, because other
// people change it too
export const unstable_dynamicStaleTime = 60;

export const generateMetadata = createPageMetadata({
  title: 'Inbox.title',
  description: 'Inbox.text'
});

export default function InboxPage({ searchParams }: { searchParams: InboxSearchParams }) {
  const t = useTranslations('Inbox');

  return (
    <div className="@container flex flex-col flex-1 gap-5 min-h-120">
      <header className="flex flex-col gap-1">
        <h1 className="text-3xl font-bold tracking-tight">{t('title')}</h1>
        <p className="text-muted-foreground">{t('text')}</p>
      </header>

      <Suspense fallback={<InboxSkeleton />}>
        <InboxPanes searchParams={searchParams} />
      </Suspense>
    </div>
  );
}

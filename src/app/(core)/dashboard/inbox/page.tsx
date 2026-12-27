import { Suspense } from 'react';

import { InboxPanes, type InboxSearchParams } from './_components/inbox-panes';
import { InboxSkeleton } from './_components/skeletons';

export default function InboxPage({ searchParams }: { searchParams: InboxSearchParams }) {
  return (
    <div className="@container flex flex-col flex-1 gap-5 min-h-120">
      <header className="flex flex-col gap-1">
        <h1 className="text-3xl font-bold tracking-tight">Inbox</h1>
        <p className="text-muted-foreground">Messages from companies you applied to.</p>
      </header>

      <Suspense fallback={<InboxSkeleton />}>
        <InboxPanes searchParams={searchParams} />
      </Suspense>
    </div>
  );
}

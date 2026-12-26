import { Suspense } from 'react';
import { getOffersView } from '@/lib/offers-view/get-offers-view';

import { Skeleton } from '@/components/ui/skeleton';
import { ViewSwitch } from './view-switch';

export function SavedViewSwitch() {
  return (
    <Suspense fallback={<Skeleton className="w-17.5 h-7.5 rounded-full" />}>
      <SavedView />
    </Suspense>
  );
}

async function SavedView() {
  return <ViewSwitch savedView={await getOffersView()} />;
}

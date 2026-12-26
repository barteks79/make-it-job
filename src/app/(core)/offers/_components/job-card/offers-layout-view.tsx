'use client';

import { useOffersView } from '@/hooks/use-offers-view';
import { type OffersView } from '@/config/offers-view';

// Both layouts come ready from the server, so switching does not need another request
export function OffersLayoutView({
  savedView,
  table,
  cards
}: {
  savedView: OffersView;
  table: React.ReactNode;
  cards: React.ReactNode;
}) {
  const { view } = useOffersView(savedView);
  return view === 'cards' ? cards : table;
}

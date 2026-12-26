import 'server-only';

import { cookies } from 'next/headers';
import { DEFAULT_OFFERS_VIEW, OFFERS_VIEW_COOKIE, type OffersView } from '@/config/offers-view';

// The layout the user picked the last time, so the first render already matches it
export async function getOffersView(): Promise<OffersView> {
  const cookieStore = await cookies();
  const view = cookieStore.get(OFFERS_VIEW_COOKIE)?.value;

  return view === 'table' || view === 'cards' ? view : DEFAULT_OFFERS_VIEW;
}

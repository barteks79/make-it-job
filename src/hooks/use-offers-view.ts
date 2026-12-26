'use client';

import { useSyncExternalStore } from 'react';
import { OFFERS_VIEW_COOKIE, type OffersView } from '@/config/offers-view';

const ONE_YEAR = 60 * 60 * 24 * 365;

// Shared by the switch and the list, which live in different parts of the route
let currentView: OffersView | undefined;
const listeners = new Set<() => void>();

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

function setView(view: OffersView) {
  currentView = view;
  document.cookie = `${OFFERS_VIEW_COOKIE}=${view}; path=/; max-age=${ONE_YEAR}; samesite=lax`;
  listeners.forEach(listener => listener());
}

// Switches instantly in the browser, the cookie lets the server render the same layout next time
export function useOffersView(savedView: OffersView) {
  const view = useSyncExternalStore(
    subscribe,
    () => currentView ?? savedView,
    () => savedView
  );

  return { view, setView };
}

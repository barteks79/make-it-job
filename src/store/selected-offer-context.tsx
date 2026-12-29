'use client';

import { createContext, startTransition, useContext, useOptimistic } from 'react';
import { useFilterAddress } from '@/hooks/use-filter-address';

type SelectedOfferContextT = {
  pendingId: string | undefined; // empty when the offer is being closed
  setPendingId: (postId: string) => void;
};

const SelectedOfferContext = createContext<SelectedOfferContextT | undefined>(undefined);

// Shared by the list and the details panel, so the panel opens on click, before the server answers.
// The address is read only in the hook, so the provider can be a part of the prerendered page
export function SelectedOfferProvider({ children }: { children: React.ReactNode }) {
  // Goes back to undefined once the address has the new offer
  const [pendingId, setPendingId] = useOptimistic<string | undefined, string>(
    undefined,
    (_, postId) => postId
  );

  return (
    <SelectedOfferContext.Provider value={{ pendingId, setPendingId }}>
      {children}
    </SelectedOfferContext.Provider>
  );
}

export function useSelectedOffer() {
  const context = useContext(SelectedOfferContext);
  if (!context) throw new Error('useSelectedOffer must be used within a SelectedOfferProvider');

  const { pendingId, setPendingId } = context;
  const { searchParams, setFilter } = useFilterAddress();
  const loadedId = searchParams.get('job') ?? '';
  const selectedId = pendingId ?? loadedId;

  function selectOffer(postId: string) {
    startTransition(() => {
      setPendingId(postId);
      setFilter('job', postId);
    });
  }

  return {
    selectedId,
    isLoading: Boolean(selectedId) && selectedId !== loadedId,
    selectOffer,
    closeOffer: () => selectOffer('')
  };
}

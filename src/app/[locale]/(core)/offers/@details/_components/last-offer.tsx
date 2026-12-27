'use client';

import { useState } from 'react';

// Keeps the last offer on screen after it is deselected, so the panel does not go blank while closing
export function LastOffer({ children }: { children: React.ReactNode }) {
  const [lastOffer, setLastOffer] = useState(children);

  if (children && children !== lastOffer) setLastOffer(children);

  return children ?? lastOffer;
}

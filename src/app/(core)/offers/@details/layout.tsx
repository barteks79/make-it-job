import { Suspense } from 'react';
import { DetailsPanel } from './_components/details-panel';

export default function DetailsLayout({ children }: { children: React.ReactNode }) {
  return (
    <Suspense fallback={null}>
      <DetailsPanel>{children}</DetailsPanel>
    </Suspense>
  );
}

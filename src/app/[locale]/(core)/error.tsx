'use client';

import { ErrorScreen, type ErrorScreenProps } from '@/components/custom/error-screen';

// Leaves the navigation on the screen
export default function CoreErrorPage(props: ErrorScreenProps) {
  return (
    <main className="flex flex-col flex-1 overflow-y-auto">
      <ErrorScreen {...props} />
    </main>
  );
}

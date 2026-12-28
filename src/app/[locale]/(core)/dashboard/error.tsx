'use client';

import { ErrorScreen, type ErrorScreenProps } from '@/components/custom/error-screen';

// Leaves the navigation and the sidebar on the screen
export default function DashboardErrorPage(props: ErrorScreenProps) {
  return (
    // Takes back the padding of the layout, so the background reaches the edges
    <div className="flex flex-col flex-1 -mx-4 -mb-6 md:-mx-10">
      <ErrorScreen {...props} />
    </div>
  );
}

import { Suspense } from 'react';

import { DashboardBreadcrumb } from './_components/dashboard-breadcrumb';
import { DashboardSidebar } from './_components/dashboard-sidebar';

export default async function DashboardLayout({ children }: React.PropsWithChildren) {
  return (
    <div className="flex flex-1 overflow-y-auto">
      <DashboardSidebar />
      <main className="flex flex-col flex-1 gap-4 min-w-0 px-4 md:px-10 py-6">
        {/* Waits only on pages with an id in the address */}
        <Suspense fallback={<div className="h-5" />}>
          <DashboardBreadcrumb />
        </Suspense>
        {children}
      </main>
    </div>
  );
}

'use client';

import { ErrorScreen, type ErrorScreenProps } from '@/components/custom/error-screen';
import { FloatingNavigation } from '@/components/custom/floating-navigation';

export default function ErrorPage(props: ErrorScreenProps) {
  return (
    <div className="flex flex-col flex-1 overflow-y-auto">
      <FloatingNavigation />
      <main className="flex flex-col flex-1">
        <ErrorScreen {...props} />
      </main>
    </div>
  );
}

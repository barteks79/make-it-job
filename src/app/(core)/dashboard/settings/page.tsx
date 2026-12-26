import { Suspense } from 'react';

import { Toaster } from '@/components/ui/sonner';
import { FormSection, FormSections } from '../_components/form-section';
import { AccountSections } from './_components/account-sections';
import { AccountSectionsSkeleton } from './_components/skeletons';
import { ThemePicker } from './_components/theme-picker';

type SettingsPageProps = { searchParams: Promise<{ error?: string | string[] }> };

export default function SettingsPage({ searchParams }: SettingsPageProps) {
  return (
    <div className="flex flex-col gap-6 max-w-6xl pb-8">
      <header className="flex flex-col gap-1">
        <h1 className="text-3xl font-bold tracking-tight">Settings</h1>
        <p className="text-muted-foreground">Manage how you sign in and how the app looks.</p>
      </header>

      <FormSections>
        <Suspense fallback={<AccountSectionsSkeleton />}>
          <AccountSections searchParams={searchParams} />
        </Suspense>

        <FormSection title="Appearance" description="Saved in this browser.">
          <ThemePicker />
        </FormSection>
      </FormSections>

      <Toaster position="top-center" />
    </div>
  );
}

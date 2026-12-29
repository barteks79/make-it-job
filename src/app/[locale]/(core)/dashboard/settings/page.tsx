import { Suspense } from 'react';
import { useTranslations } from 'next-intl';

import { Toaster } from '@/components/ui/sonner';
import { FormSection, FormSections } from '../_components/form-section';
import { AccountSections } from './_components/account-sections';
import { DeleteAccount } from './_components/delete-account';
import { AccountSectionsSkeleton, DeleteAccountSkeleton } from './_components/skeletons';
import { ThemePicker } from './_components/theme-picker';
import { LanguageSwitch } from '@/components/custom/language-switch';
import { createPageMetadata } from '@/lib/page-metadata';

type SettingsPageProps = { searchParams: Promise<{ error?: string | string[] }> };

// The browser shows a visited page again without loading it, for 5 minutes. Only the user changes
// it, and saving anything clears what the browser keeps
export const unstable_dynamicStaleTime = 300;

export const generateMetadata = createPageMetadata({
  title: 'Settings.title',
  description: 'Settings.text'
});

export default function SettingsPage({ searchParams }: SettingsPageProps) {
  const t = useTranslations('Settings');

  return (
    <div className="flex flex-col gap-6 max-w-6xl pb-8">
      <header className="flex flex-col gap-1">
        <h1 className="text-3xl font-bold tracking-tight">{t('title')}</h1>
        <p className="text-muted-foreground">{t('text')}</p>
      </header>

      <FormSections>
        <Suspense fallback={<AccountSectionsSkeleton />}>
          <AccountSections searchParams={searchParams} />
        </Suspense>

        <FormSection title={t('theme.title')} description={t('theme.description')}>
          <ThemePicker />
        </FormSection>

        <FormSection title={t('language.title')} description={t('language.description')}>
          <LanguageSwitch variant="full" />
        </FormSection>

        <FormSection title={t('deleteAccount.title')} description={t('deleteAccount.description')}>
          <Suspense fallback={<DeleteAccountSkeleton />}>
            <DeleteAccount />
          </Suspense>
        </FormSection>
      </FormSections>

      <Toaster position="top-center" />
    </div>
  );
}

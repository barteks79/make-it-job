import { Suspense } from 'react';
import { auth } from '@/lib/auth';
import { getResumeByUserId } from '@/lib/resume/get-resume';
import { headers } from 'next/headers';
import { unauthorized } from 'next/navigation';
import { getTranslations } from 'next-intl/server';

import { ProfileForm } from './_components/profile-form';
import { ProfileSkeleton } from './_components/profile-skeleton';
import ProfileFormProvider from '@/store/profile-form';
import { Toaster } from '@/components/ui/sonner';
import { createPageMetadata } from '@/lib/page-metadata';

// The browser shows a visited page again without loading it, for 5 minutes. Only the user changes
// it, and saving anything clears what the browser keeps
export const unstable_dynamicStaleTime = 300;

export const generateMetadata = createPageMetadata({
  title: 'Profile.title',
  description: 'Profile.text'
});

export default async function ProfilePage() {
  const t = await getTranslations('Profile');

  return (
    <div className="flex flex-col gap-6 pb-8">
      <header className="flex flex-col gap-1">
        <h1 className="text-3xl font-bold tracking-tight">{t('title')}</h1>
        <p className="text-muted-foreground">{t('text')}</p>
      </header>

      <ProfileFormProvider fallback={<ProfileSkeleton />}>
        <Suspense fallback={<ProfileSkeleton />}>
          <ProfileFormWithResume />
        </Suspense>
      </ProfileFormProvider>

      <Toaster position="top-center" />
    </div>
  );
}

async function ProfileFormWithResume() {
  const data = await auth.api.getSession({ headers: await headers() });
  if (!data) unauthorized();

  const resume = await getResumeByUserId(data.user.id);
  return (
    <ProfileForm initialResumeName={resume ? `${resume.fileName}${resume.extension}` : null} />
  );
}

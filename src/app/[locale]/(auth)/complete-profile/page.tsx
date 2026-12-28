import { Suspense } from 'react';
import { auth } from '@/lib/auth';
import { getResumeByUserId } from '@/lib/resume/get-resume';
import { io } from 'next/cache';
import { headers } from 'next/headers';
import { unauthorized } from 'next/navigation';

import ProfileFormProvider from '@/store/profile-form';
import { createPageMetadata } from '@/lib/page-metadata';
import { ProfileSteps } from './_components/profile-steps';
import { ProfileStepsSkeleton } from './_components/profile-steps-skeleton';

export const generateMetadata = createPageMetadata({
  title: 'Metadata.completeProfile.title',
  description: 'Metadata.completeProfile.description'
});

export default function CompleteProfilePage() {
  return (
    <ProfileFormProvider fallback={<ProfileStepsSkeleton />}>
      <Suspense fallback={<ProfileStepsSkeleton />}>
        <ProfileStepsWithResume />
      </Suspense>
    </ProfileFormProvider>
  );
}

async function ProfileStepsWithResume() {
  await io(); // the session check depends on the current time
  const data = await auth.api.getSession({ headers: await headers() });
  if (!data) unauthorized();

  const resume = await getResumeByUserId(data.user.id);
  return (
    <ProfileSteps initialResumeName={resume ? `${resume.fileName}${resume.extension}` : null} />
  );
}

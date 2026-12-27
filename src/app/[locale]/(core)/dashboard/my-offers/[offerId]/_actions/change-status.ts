'use server';

import { auth } from '@/lib/auth';
import { headers } from 'next/headers';
import { unauthorized } from 'next/navigation';
import { refresh, updateTag } from 'next/cache';

import { getApplicant } from '@/lib/hiring/get-applicant';
import { updateApplicationStatus } from '@/lib/hiring/update-application-status';
import { APPLICATION_STATUSES, type ApplicationStatus } from '@/config/application-status';
import { errorMessage } from '@/lib/error-message';

export async function changeStatus(
  applicationId: string,
  status: ApplicationStatus
): Promise<{ error?: string }> {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) unauthorized();

  if (!APPLICATION_STATUSES.includes(status)) return { error: errorMessage('statusMissing') };

  try {
    const applicant = await getApplicant({ applicationId, userId: session.user.id });
    if (!applicant) return { error: errorMessage('applicationMissing') };

    await updateApplicationStatus({ applicationId, status });
    updateTag(`applications:${applicant.candidate.id}`); // the candidate's list of applications
  } catch (error) {
    console.error('Changing the status of an application failed', error);
    return { error: errorMessage('statusNotChanged') };
  }

  refresh();
  return {};
}

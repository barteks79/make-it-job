import { auth } from '@/lib/auth';
import { getApplicant } from '@/lib/hiring/get-applicant';
import { getDownloadUrl } from '@/lib/storage';
import { headers } from 'next/headers';

type ResumeContext = { params: Promise<{ offerId: string; applicationId: string }> };

// Opens the resume of a candidate, only for the owner of the offer they applied to
export async function GET(_request: Request, { params }: ResumeContext) {
  const data = await auth.api.getSession({ headers: await headers() });
  if (!data) return new Response('Unauthorized', { status: 401 });

  const { offerId, applicationId } = await params;
  const applicant = await getApplicant({ applicationId, userId: data.user.id });
  if (!applicant?.resume || applicant.post.id !== offerId)
    return new Response('Not found', { status: 404 });

  const { key, fileName, extension } = applicant.resume;
  const url = await getDownloadUrl('resume', key, `${fileName}${extension}`);

  return new Response(null, {
    status: 302,
    headers: { Location: url, 'Cache-Control': 'private, no-store' }
  });
}

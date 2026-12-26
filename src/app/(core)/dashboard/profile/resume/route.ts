import { auth } from '@/lib/auth';
import { getResumeByUserId } from '@/lib/resume/get-resume';
import { getDownloadUrl } from '@/lib/storage';
import { headers } from 'next/headers';

// Opens the user's own resume through a link which expires after a few minutes
export async function GET() {
  const data = await auth.api.getSession({ headers: await headers() });
  if (!data) return new Response('Unauthorized', { status: 401 });

  const resume = await getResumeByUserId(data.user.id);
  if (!resume) return new Response('Not found', { status: 404 });

  const url = await getDownloadUrl('resume', resume.key, `${resume.fileName}${resume.extension}`);
  return new Response(null, {
    status: 302,
    headers: { Location: url, 'Cache-Control': 'private, no-store' }
  });
}

import { auth } from '@/lib/auth';
import { getAppliedPostIds } from '@/lib/application/get-applied-post-ids';
import { headers } from 'next/headers';
import { io } from 'next/cache';

import { ApplyButton } from '../../_components/job-card/apply-button';
import type { JobPostWithCompany } from '@/lib/post/get-post-by-id';

export async function DetailsApplyButton({ post, company }: JobPostWithCompany) {
  await io(); // reading the session checks the current time, so it has to happen at request time
  const data = await auth.api.getSession({ headers: await headers() });
  const appliedPostIds = await getAppliedPostIds(data?.user.id);

  return (
    <ApplyButton
      className="w-full"
      post={post}
      company={company}
      isApplied={appliedPostIds.includes(post.id)}
      isSignedIn={Boolean(data)}
    />
  );
}

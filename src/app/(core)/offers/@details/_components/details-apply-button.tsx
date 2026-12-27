import { auth } from '@/lib/auth';
import { getAppliedPostIds } from '@/lib/application/get-applied-post-ids';
import { headers } from 'next/headers';
import { io } from 'next/cache';

import Link from 'next/link';

import { Button } from '@/components/ui/button';
import { ApplyButton } from '../../_components/job-card/apply-button';
import type { JobPostWithCompany } from '@/lib/post/get-post-by-id';

export async function DetailsApplyButton({ post, company }: JobPostWithCompany) {
  await io(); // reading the session checks the current time, so it has to happen at request time
  const data = await auth.api.getSession({ headers: await headers() });

  if (data && company.ownerId === data.user.id)
    return (
      <Button asChild variant="outline" className="w-full">
        <Link href={`/dashboard/my-offers/${post.id}`}>Manage your offer</Link>
      </Button>
    );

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

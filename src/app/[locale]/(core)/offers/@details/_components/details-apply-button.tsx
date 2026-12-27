import { auth } from '@/lib/auth';
import { getAppliedPostIds } from '@/lib/application/get-applied-post-ids';
import { headers } from 'next/headers';
import { io } from 'next/cache';
import { getTranslations } from 'next-intl/server';

import { Link } from '@/i18n/navigation';

import { Button } from '@/components/ui/button';
import { ApplyButton } from '../../_components/job-card/apply-button';
import type { Company } from '@/db/schema';
import type { LocalizedPost } from '@/lib/post/localize-post';

type DetailsApplyButtonProps = { post: LocalizedPost; company: Company };

export async function DetailsApplyButton({ post, company }: DetailsApplyButtonProps) {
  const t = await getTranslations('Offers');
  await io(); // reading the session checks the current time, so it has to happen at request time
  const data = await auth.api.getSession({ headers: await headers() });

  if (data && company.ownerId === data.user.id)
    return (
      <Button asChild variant="outline" className="w-full">
        <Link href={`/dashboard/my-offers/${post.id}`}>{t('manage')}</Link>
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

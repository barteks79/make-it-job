import { useTranslations } from 'next-intl';

import { Link } from '@/i18n/navigation';

import { Button } from '@/components/ui/button';
import { ApplyButton } from '../../_components/job-card/apply-button';
import type { Company } from '@/db/schema';
import type { Viewer } from '@/lib/application/get-viewer';
import type { LocalizedPost } from '@/lib/post/localize-post';

type DetailsApplyButtonProps = { post: LocalizedPost; company: Company; viewer: Viewer };

export function DetailsApplyButton({ post, company, viewer }: DetailsApplyButtonProps) {
  const t = useTranslations('Offers');

  if (company.ownerId === viewer.userId)
    return (
      <Button asChild variant="outline" className="w-full">
        <Link href={`/dashboard/my-offers/${post.id}`}>{t('manage')}</Link>
      </Button>
    );

  return (
    <ApplyButton
      className="w-full"
      post={post}
      company={company}
      isApplied={viewer.appliedPostIds.includes(post.id)}
      isSignedIn={Boolean(viewer.userId)}
    />
  );
}

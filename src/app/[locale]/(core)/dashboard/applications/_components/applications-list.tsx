import { useFormatter, useTranslations } from 'next-intl';
import type { UserApplication } from '@/lib/application/get-user-applications';
import type { LocalizedPost } from '@/lib/post/localize-post';
import { Link } from '@/i18n/navigation';

import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { CompanyMark } from '@/components/custom/company-mark';
import { RelativeDate } from '@/components/custom/relative-date';
import { JobTypeBadge } from '../../../offers/_components/job-card/job-tag-badge';
import { APPLICATION_STATUS_TONES } from '@/config/application-status';
import { OptionLabel } from '@/components/custom/option-label';

type ApplicationEntry = Omit<UserApplication, 'post'> & { post: LocalizedPost };

export function ApplicationsList({ applications }: { applications: ApplicationEntry[] }) {
  return (
    <ul className="flex flex-col rounded-xl bg-card shadow-raised divide-y divide-border">
      {applications.map(entry => (
        <ApplicationListItem key={entry.application.id} entry={entry} />
      ))}
    </ul>
  );
}

function ApplicationListItem({ entry }: { entry: ApplicationEntry }) {
  const t = useTranslations('Applications');
  const format = useFormatter();
  const { application, post, company } = entry;

  return (
    <li className="flex flex-col lg:flex-row lg:items-center gap-3.5 lg:gap-5 px-4 md:px-5 py-3.5">
      <div className="flex flex-1 items-center gap-3 min-w-0">
        <CompanyMark name={company.name} logo={company.image} />

        <div className="flex flex-col min-w-0">
          <h2 className="text-sm font-medium truncate">{post.position}</h2>
          <p className="text-sm text-muted-foreground truncate">
            {company.name} · {t('applied')} <RelativeDate date={application.createdAt} />
          </p>
        </div>
      </div>

      <ul className="flex gap-1.5">
        <JobTypeBadge type={post.workType} />
        <JobTypeBadge type={post.jobType} />
      </ul>

      <div className="flex justify-between items-center gap-5">
        <p className="text-sm font-medium tabular-nums lg:w-18 lg:text-right">
          {format.number(post.salary, 'salary')}
        </p>

        <div className="flex lg:justify-end lg:w-20">
          <Badge variant="outline" className={APPLICATION_STATUS_TONES[application.status]}>
            <OptionLabel group="status" value={application.status} />
          </Badge>
        </div>

        {/* The offer details are visible only on screens this wide */}
        <Button asChild variant="outline" size="sm" className="hidden xl:inline-flex">
          <Link href={`/offers?job=${post.id}`}>{t('viewOffer')}</Link>
        </Button>
      </div>
    </li>
  );
}

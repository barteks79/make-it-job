import { useTranslations } from 'next-intl';
import type { ApplicantSummary } from '@/lib/hiring/get-applicants';
import { getProfileImage } from '@/lib/storage/get-profile-image';
import { Link } from '@/i18n/navigation';

import { Badge } from '@/components/ui/badge';
import { LocalTime } from '@/components/custom/local-time';
import { UserAvatar } from '@/components/custom/user-avatar';
import { createApplicantsUrl } from './applicants-url';
import { getCandidateName } from './candidate-name';
import { APPLICATION_STATUS_TONES } from '@/config/application-status';
import { cn } from '@/lib/utils';
import { OptionLabel } from '@/components/custom/option-label';

type ApplicantsListProps = {
  applicants: ApplicantSummary[];
  offerId: string;
  selectedId: string | undefined;
  status: string | undefined; // the chosen tab
};

export function ApplicantsList({ applicants, offerId, selectedId, status }: ApplicantsListProps) {
  const t = useTranslations('MyOffers');
  if (applicants.length === 0)
    return (
      <p className="px-4 py-10 text-sm text-center text-muted-foreground">
        {t('noneWithStatus')}
      </p>
    );

  return (
    <ul className="flex flex-col flex-1 gap-0.5 min-h-0 p-1.5 overflow-y-auto scrollbar-thin">
      {applicants.map(applicant => (
        <li key={applicant.applicationId}>
          <ApplicantLink
            applicant={applicant}
            href={createApplicantsUrl({ offerId, applicant: applicant.applicationId, status })}
            isSelected={applicant.applicationId === selectedId}
          />
        </li>
      ))}
    </ul>
  );
}

type ApplicantLinkProps = { applicant: ApplicantSummary; href: string; isSelected: boolean };

function ApplicantLink({ applicant, href, isSelected }: ApplicantLinkProps) {
  const t = useTranslations('MyOffers');
  const { candidate, status, appliedAt, hasUnreadReply } = applicant;
  const skills = candidate.profile.skills ?? [];

  return (
    <Link
      href={href}
      scroll={false}
      aria-current={isSelected ? 'true' : undefined}
      className={cn(
        'flex gap-3 px-2.5 py-3 rounded-lg outline-none transition-colors duration-75 focus-visible:ring-2 focus-visible:ring-ring/60',
        isSelected ? 'bg-accent' : 'hover:bg-accent/50'
      )}
    >
      <UserAvatar src={getProfileImage(candidate)} alt="" className="size-9" />

      <div className="flex flex-col flex-1 gap-0.5 min-w-0 text-sm">
        <div className="flex justify-between items-baseline gap-3">
          <span className={cn('truncate', hasUnreadReply ? 'font-semibold' : 'font-medium')}>
            {getCandidateName(candidate)}
          </span>
          <LocalTime
            date={appliedAt}
            variant="short"
            className="shrink-0 text-xs text-muted-foreground tabular-nums"
          />
        </div>

        <p className="text-muted-foreground truncate">
          {skills.length > 0 ? skills.join(', ') : t('noSkills')}
        </p>

        <div className="flex justify-between items-center gap-3 mt-1">
          <Badge variant="outline" className={APPLICATION_STATUS_TONES[status]}>
            <OptionLabel group="status" value={status} />
          </Badge>

          {hasUnreadReply ? (
            <span className="flex items-center gap-1.5 text-xs font-medium">
              {t('newReply')}
              <span aria-hidden className="size-2 rounded-full bg-primary" />
            </span>
          ) : undefined}
        </div>
      </div>
    </Link>
  );
}

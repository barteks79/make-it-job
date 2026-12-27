import { Suspense } from 'react';
import { getTranslations } from 'next-intl/server';
import { useTranslations } from 'next-intl';
import { getApplicants } from '@/lib/hiring/get-applicants';
import { UserRoundIcon, UsersRoundIcon } from 'lucide-react';

import { StatusTabs } from '../../../applications/_components/status-tabs';
import { InboxFrame } from '../../../inbox/_components/inbox-frame';
import { InboxNotice } from '../../../inbox/_components/inbox-notice';
import { ConversationSkeleton } from '../../../inbox/_components/skeletons';
import { ApplicantDetails } from './applicant-details';
import { ApplicantsList } from './applicants-list';
import { APPLICATION_STATUSES } from '@/config/application-status';

type ApplicantsPanesProps = {
  offerId: string;
  userId: string; // owner of the offer
  selectedId: string | undefined;
  status: string | undefined;
};

export async function ApplicantsPanes({
  offerId,
  userId,
  selectedId,
  status
}: ApplicantsPanesProps) {
  const t = await getTranslations('MyOffers');
  const applicants = await getApplicants({
    offerId,
    userId,
    status: APPLICATION_STATUSES.find(value => value.toLowerCase() === status)
  });

  return (
    <InboxFrame
      isConversationOpen={Boolean(selectedId)}
      labels={{ list: t('applicants'), content: t('applicantDetails') }}
      list={
        <>
          <div className="shrink-0 p-3 border-b">
            <StatusTabs scroll={false} className="sm:w-full [&>button]:px-1.5" />
          </div>
          <ApplicantsList
            applicants={applicants}
            offerId={offerId}
            selectedId={selectedId}
            status={status}
          />
        </>
      }
    >
      {selectedId ? (
        <Suspense key={selectedId} fallback={<ConversationSkeleton />}>
          <ApplicantDetails
            applicationId={selectedId}
            offerId={offerId}
            userId={userId}
            status={status}
          />
        </Suspense>
      ) : (
        <InboxNotice
          icon={UserRoundIcon}
          title={t('noneSelected.title')}
          description={t('noneSelected.text')}
        />
      )}
    </InboxFrame>
  );
}

export function NoApplicants({ isClosed }: { isClosed: boolean }) {
  const t = useTranslations('MyOffers');

  return (
    <div className="rounded-xl bg-card shadow-raised">
      <InboxNotice
        icon={UsersRoundIcon}
        title={t('noApplicants.title')}
        description={
          isClosed
            ? t('noApplicants.closed')
            : t('noApplicants.open')
        }
      />
    </div>
  );
}

import { Suspense } from 'react';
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
  const applicants = await getApplicants({
    offerId,
    userId,
    status: APPLICATION_STATUSES.find(value => value.toLowerCase() === status)
  });

  return (
    <InboxFrame
      isConversationOpen={Boolean(selectedId)}
      labels={{ list: 'Applicants', content: 'Applicant details' }}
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
          title="No one selected"
          description="Choose a person from the list to see their profile and write to them."
        />
      )}
    </InboxFrame>
  );
}

export function NoApplicants({ isClosed }: { isClosed: boolean }) {
  return (
    <div className="rounded-xl bg-card shadow-raised">
      <InboxNotice
        icon={UsersRoundIcon}
        title="No applications yet"
        description={
          isClosed
            ? 'This offer is closed, so nobody can apply. Open it again to get applications.'
            : 'People who apply to this offer will show up here.'
        }
      />
    </div>
  );
}

import { Fragment } from 'react';
import {
  getApplicant,
  getApplicationMessages,
  type Applicant,
  type ApplicationMessage
} from '@/lib/hiring/get-applicant';
import { getProfileImage } from '@/lib/storage/get-profile-image';
import Link from 'next/link';
import { ArrowLeftIcon, FileTextIcon, UserSearchIcon } from 'lucide-react';

import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { CompanyMark } from '@/components/custom/company-mark';
import { UserAvatar } from '@/components/custom/user-avatar';
import { InboxNotice } from '../../../inbox/_components/inbox-notice';
import { MarkAsRead } from '../../../inbox/_components/mark-as-read';
import { Message } from '../../../inbox/_components/message';
import { MessageScroller } from '../../../inbox/_components/message-scroller';
import { ReplyForm } from '../../../inbox/_components/reply-form';
import { createApplicantsUrl } from './applicants-url';
import { getCandidateName } from './candidate-name';
import { FirstMessageForm } from './first-message-form';
import { StatusControl } from './status-control';
import { markRepliesAsRead } from '../_actions/mark-replies-as-read';
import { sendMessage } from '../_actions/send-message';
import { createRelativeDate } from '@/lib/utils';

type ApplicantDetailsProps = {
  applicationId: string;
  offerId: string;
  userId: string; // owner of the offer
  status: string | undefined; // the chosen tab
};

export async function ApplicantDetails({
  applicationId,
  offerId,
  userId,
  status
}: ApplicantDetailsProps) {
  const applicant = await getApplicant({ applicationId, userId });
  const listUrl = createApplicantsUrl({ offerId, status });

  if (!applicant || applicant.post.id !== offerId)
    return (
      <InboxNotice
        icon={UserSearchIcon}
        title="Application not found"
        description="The candidate may have deleted their account."
      >
        <Button asChild variant="outline">
          <Link href={listUrl} scroll={false}>
            Back to applicants
          </Link>
        </Button>
      </InboxNotice>
    );

  const messages = await getApplicationMessages(applicationId);
  const hasUnread = messages.some(({ sender, readAt }) => sender === 'Candidate' && !readAt);

  return (
    <article className="flex flex-col flex-1 min-h-0">
      <ApplicantHeader applicant={applicant} listUrl={listUrl} />

      <Tabs defaultValue={hasUnread ? 'messages' : 'profile'} className="flex-1 gap-0 min-h-0">
        <div className="shrink-0 px-4 @2xl:px-6 py-3 border-b">
          <TabsList>
            <TabsTrigger value="profile" className="px-3 cursor-pointer">
              Profile
            </TabsTrigger>
            <TabsTrigger value="messages" className="px-3 cursor-pointer">
              Messages
              {messages.length > 0 ? (
                <span className="text-xs text-muted-foreground tabular-nums">
                  {messages.length}
                </span>
              ) : undefined}
              {hasUnread ? (
                <span className="size-2 rounded-full bg-primary">
                  <span className="sr-only">Unread</span>
                </span>
              ) : undefined}
            </TabsTrigger>
          </TabsList>
        </div>

        <TabsContent
          value="profile"
          className="flex flex-col min-h-0 divide-y divide-border overflow-y-auto scrollbar-thin animate-in fade-in-0 duration-300 data-[state=inactive]:hidden"
        >
          <CandidateProfile applicant={applicant} />
        </TabsContent>

        <TabsContent
          value="messages"
          className="flex flex-col min-h-0 animate-in fade-in-0 duration-300 data-[state=inactive]:hidden"
        >
          {/* Shown only while this tab is open, so replies stay unread until then */}
          {hasUnread ? (
            <MarkAsRead id={applicationId} markAsRead={markRepliesAsRead} />
          ) : undefined}

          <CandidateMessages applicant={applicant} messages={messages} />
        </TabsContent>
      </Tabs>
    </article>
  );
}

function ApplicantHeader({ applicant, listUrl }: { applicant: Applicant; listUrl: string }) {
  const { applicationId, candidate, status, appliedAt } = applicant;

  return (
    <header className="flex flex-wrap items-center gap-3 shrink-0 px-4 @2xl:px-6 py-3 border-b">
      <Button asChild variant="ghost" size="icon" className="size-8 -ml-1.5 @2xl:hidden">
        <Link href={listUrl} scroll={false} aria-label="Back to applicants">
          <ArrowLeftIcon />
        </Link>
      </Button>

      <UserAvatar src={getProfileImage(candidate)} alt="" className="size-10" />

      <div className="flex flex-col flex-1 min-w-32">
        <h3 className="font-semibold tracking-tight truncate">{getCandidateName(candidate)}</h3>
        <p className="text-sm text-muted-foreground truncate">
          Applied {createRelativeDate(appliedAt)}
        </p>
      </div>

      <StatusControl applicationId={applicationId} status={status} />
    </header>
  );
}

function CandidateProfile({ applicant }: { applicant: Applicant }) {
  const { applicationId, candidate, post, resume } = applicant;
  const { biography, skills = [] } = candidate.profile;

  return (
    <>
      <ProfileSection title="About">
        <p className="max-w-prose text-sm text-muted-foreground text-pretty whitespace-pre-line wrap-anywhere">
          {biography?.trim() || 'The candidate has not written anything about themselves.'}
        </p>
      </ProfileSection>

      <ProfileSection title="Skills">
        {skills.length > 0 ? (
          <ul className="flex flex-wrap gap-1.5">
            {skills.map(skill => (
              <li key={skill} className="flex min-w-0">
                <Badge
                  variant="outline"
                  className="block max-w-full truncate font-normal bg-secondary"
                >
                  {skill}
                </Badge>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-sm text-muted-foreground">No skills added.</p>
        )}
      </ProfileSection>

      <ProfileSection title="Resume">
        {resume ? (
          <Button asChild variant="outline" size="sm" className="self-start max-w-full">
            <a
              href={`/dashboard/my-offers/${post.id}/applicants/${applicationId}/resume`}
              target="_blank"
              rel="noopener"
            >
              <FileTextIcon className="size-3.5" />
              <span className="truncate">
                {resume.fileName}
                {resume.extension}
              </span>
            </a>
          </Button>
        ) : (
          <p className="text-sm text-muted-foreground">No resume added.</p>
        )}
      </ProfileSection>
    </>
  );
}

function ProfileSection({ title, children }: React.PropsWithChildren<{ title: string }>) {
  return (
    <section className="flex flex-col gap-2.5 px-4 @2xl:px-6 py-5">
      <h4 className="text-sm font-medium">{title}</h4>
      {children}
    </section>
  );
}

type CandidateMessagesProps = { applicant: Applicant; messages: ApplicationMessage[] };

function CandidateMessages({ applicant, messages }: CandidateMessagesProps) {
  const { applicationId, candidate, companyName, post } = applicant;
  const candidateName = getCandidateName(candidate);

  if (messages.length === 0)
    return (
      <FirstMessageForm
        applicationId={applicationId}
        candidateName={candidateName}
        position={post.position}
        companyName={companyName}
      />
    );

  return (
    <>
      <MessageScroller messageCount={messages.length}>
        {messages.map((message, idx) => (
          <Fragment key={message.id}>
            {message.conversationId === messages[idx - 1]?.conversationId ? undefined : (
              <li className="px-4 @2xl:px-6 py-3 text-sm font-medium bg-secondary/50">
                {message.subject}
              </li>
            )}

            <Message
              message={message}
              author={message.sender === 'Company' ? companyName : candidateName}
              picture={
                message.sender === 'Company' ? (
                  <CompanyMark name={companyName} />
                ) : (
                  <UserAvatar src={getProfileImage(candidate)} alt="" className="size-9" />
                )
              }
            />
          </Fragment>
        ))}
      </MessageScroller>

      <ReplyForm recipient={candidateName} sendReply={sendMessage.bind(null, applicationId)} />
    </>
  );
}

import { getConversation, type ConversationDetails } from '@/lib/inbox/get-conversation';
import { getProfileImage } from '@/lib/storage/get-profile-image';
import Link from 'next/link';
import { ArrowLeftIcon, MailQuestionMarkIcon } from 'lucide-react';

import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { CompanyMark } from '@/components/custom/company-mark';
import { UserAvatar } from '@/components/custom/user-avatar';
import { InboxNotice } from './inbox-notice';
import { MarkAsRead } from './mark-as-read';
import { Message } from './message';
import { MessageScroller } from './message-scroller';
import { ReplyForm } from './reply-form';
import { createInboxUrl } from './inbox-url';
import { markAsRead } from '../_actions/mark-as-read';
import { sendReply } from '../_actions/send-reply';
import { APPLICATION_STATUS_TONES } from '@/config/application-status';
import type { SessionUser } from '@/lib/auth';

type ConversationProps = {
  conversationId: string;
  filter: string | undefined;
  user: SessionUser;
};

export async function Conversation({ conversationId, filter, user }: ConversationProps) {
  const conversation = await getConversation({ conversationId, userId: user.id });
  const listUrl = createInboxUrl({ filter });

  if (!conversation)
    return (
      <InboxNotice
        icon={MailQuestionMarkIcon}
        title="Message not found"
        description="It may have been removed together with the offer."
      >
        <Button asChild variant="outline">
          <Link href={listUrl}>Back to inbox</Link>
        </Button>
      </InboxNotice>
    );

  const { messages, companyName } = conversation;
  const hasUnread = messages.some(({ sender, readAt }) => sender === 'Company' && !readAt);

  return (
    <article className="flex flex-col flex-1 min-h-0">
      {hasUnread ? <MarkAsRead id={conversationId} markAsRead={markAsRead} /> : undefined}

      <ConversationHeader conversation={conversation} listUrl={listUrl} />

      <MessageScroller messageCount={messages.length}>
        {messages.map(message => (
          <Message
            key={message.id}
            message={message}
            author={message.sender === 'Company' ? companyName : 'You'}
            picture={
              message.sender === 'Company' ? (
                <CompanyMark name={companyName} />
              ) : (
                <UserAvatar src={getProfileImage(user)} alt="" className="size-9" />
              )
            }
          />
        ))}
      </MessageScroller>

      <ReplyForm recipient={companyName} sendReply={sendReply.bind(null, conversationId)} />
    </article>
  );
}

type ConversationHeaderProps = { conversation: ConversationDetails; listUrl: string };

function ConversationHeader({ conversation, listUrl }: ConversationHeaderProps) {
  const { subject, status, post, companyName } = conversation;

  return (
    <header className="flex items-center gap-3 shrink-0 px-4 @2xl:px-6 py-3 border-b">
      <Button
        asChild
        variant="ghost"
        size="icon"
        className="size-8 -ml-1.5 @2xl:hidden"
      >
        <Link href={listUrl} aria-label="Back to messages">
          <ArrowLeftIcon />
        </Link>
      </Button>

      <div className="flex flex-col flex-1 min-w-0">
        <h2 className="font-semibold tracking-tight text-pretty">{subject}</h2>
        <p className="text-sm text-muted-foreground truncate">
          {companyName} · {post.position}
        </p>
      </div>

      <Badge variant="outline" className={APPLICATION_STATUS_TONES[status]}>
        <span className="sr-only">Application status: </span>
        {status}
      </Badge>

      {/* The offer details are visible only on screens this wide */}
      <Button asChild variant="outline" size="sm" className="hidden xl:inline-flex">
        <Link href={`/offers?job=${post.id}`}>View offer</Link>
      </Button>
    </header>
  );
}

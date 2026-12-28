import { getLocale, getTranslations } from 'next-intl/server';
import { useTranslations } from 'next-intl';
import { getConversation, type ConversationDetails } from '@/lib/inbox/get-conversation';
import { countUnansweredMessages } from '@/lib/inbox/unanswered-messages';
import { getProfileImage } from '@/lib/storage/get-profile-image';
import { Link } from '@/i18n/navigation';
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
import { OptionLabel } from '@/components/custom/option-label';

type ConversationProps = {
  conversationId: string;
  filter: string | undefined;
  user: SessionUser;
};

export async function Conversation({ conversationId, filter, user }: ConversationProps) {
  const t = await getTranslations('Inbox');
  const conversation = await getConversation({
    conversationId,
    userId: user.id,
    locale: await getLocale()
  });
  const listUrl = createInboxUrl({ filter });

  if (!conversation)
    return (
      <InboxNotice
        icon={MailQuestionMarkIcon}
        title={t('missing.title')}
        description={t('missing.text')}
      >
        <Button asChild variant="outline">
          <Link href={listUrl}>{t('missing.back')}</Link>
        </Button>
      </InboxNotice>
    );

  const { messages, companyName, companyLogo } = conversation;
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
            author={message.sender === 'Company' ? companyName : t('you')}
            picture={
              message.sender === 'Company' ? (
                <CompanyMark name={companyName} logo={companyLogo} />
              ) : (
                <UserAvatar src={getProfileImage(user)} alt="" className="size-9" />
              )
            }
          />
        ))}
      </MessageScroller>

      <ReplyForm
        recipient={companyName}
        unansweredCount={countUnansweredMessages(messages, 'Candidate')}
        sendReply={sendReply.bind(null, conversationId)}
      />
    </article>
  );
}

type ConversationHeaderProps = { conversation: ConversationDetails; listUrl: string };

function ConversationHeader({ conversation, listUrl }: ConversationHeaderProps) {
  const t = useTranslations('Inbox');
  const { subject, status, post, companyName } = conversation;

  return (
    <header className="flex items-center gap-3 shrink-0 px-4 @2xl:px-6 py-3 border-b">
      <Button asChild variant="ghost" size="icon" className="size-8 -ml-1.5 @2xl:hidden">
        <Link href={listUrl} aria-label={t('back')}>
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
        <span className="sr-only">{t('status')} </span>
        <OptionLabel group="status" value={status} />
      </Badge>

      {/* The offer details are visible only on screens this wide */}
      <Button asChild variant="outline" size="sm" className="hidden xl:inline-flex">
        <Link href={`/offers?job=${post.id}`}>{t('viewOffer')}</Link>
      </Button>
    </header>
  );
}

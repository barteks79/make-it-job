import { useTranslations } from 'next-intl';
import type { ConversationSummary } from '@/lib/inbox/get-conversations';
import { Link } from '@/i18n/navigation';
import { MailCheckIcon } from 'lucide-react';

import { CompanyMark } from '@/components/custom/company-mark';
import { LocalTime } from '@/components/custom/local-time';
import { InboxNotice } from './inbox-notice';
import { createInboxUrl } from './inbox-url';
import { cn } from '@/lib/utils';

type ConversationListProps = {
  conversations: ConversationSummary[];
  selectedId: string | undefined;
  filter: string | undefined;
};

export function ConversationList({ conversations, selectedId, filter }: ConversationListProps) {
  const t = useTranslations('Inbox');
  if (conversations.length === 0)
    return (
      <InboxNotice
        icon={MailCheckIcon}
        title={t('allRead.title')}
        description={t('allRead.text')}
      />
    );

  return (
    <ul className="flex flex-col flex-1 gap-0.5 min-h-0 p-1.5 overflow-y-auto scrollbar-thin">
      {conversations.map(conversation => (
        <li key={conversation.id}>
          <ConversationLink
            conversation={conversation}
            href={createInboxUrl({ conversation: conversation.id, filter })}
            isSelected={conversation.id === selectedId}
          />
        </li>
      ))}
    </ul>
  );
}

type ConversationLinkProps = {
  conversation: ConversationSummary;
  href: string;
  isSelected: boolean;
};

function ConversationLink({ conversation, href, isSelected }: ConversationLinkProps) {
  const t = useTranslations('Inbox');
  const { companyName, companyLogo, position, subject, lastMessage, isUnread } = conversation;

  return (
    <Link
      href={href}
      aria-current={isSelected ? 'true' : undefined}
      className={cn(
        'flex gap-3 px-2.5 py-3 rounded-lg outline-none transition-colors duration-75 focus-visible:ring-2 focus-visible:ring-ring/60',
        isSelected ? 'bg-accent' : 'hover:bg-accent/50'
      )}
    >
      <CompanyMark name={companyName} logo={companyLogo} />

      <div className="flex flex-col flex-1 min-w-0 text-sm">
        <div className="flex justify-between items-baseline gap-3">
          <span className={cn('truncate', isUnread ? 'font-semibold' : 'font-medium')}>
            {companyName}
          </span>
          <LocalTime
            date={lastMessage.createdAt}
            variant="short"
            className="shrink-0 text-xs text-muted-foreground tabular-nums"
          />
        </div>

        <div className="flex justify-between items-center gap-3">
          <span className={cn('truncate', isUnread ? 'font-medium' : 'text-foreground/80')}>
            {subject}
          </span>
          {isUnread ? (
            <span className="size-2 shrink-0 rounded-full bg-primary">
              <span className="sr-only">{t('unread')}</span>
            </span>
          ) : undefined}
        </div>

        <p className="text-muted-foreground truncate">
          {lastMessage.sender === 'Candidate' ? `${t('you')}: ` : undefined}
          {lastMessage.body}
        </p>

        <p className="mt-1 text-xs text-muted-foreground truncate">{position}</p>
      </div>
    </Link>
  );
}

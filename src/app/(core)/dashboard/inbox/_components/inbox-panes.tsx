import { Suspense } from 'react';
import { auth } from '@/lib/auth';
import { getConversations } from '@/lib/inbox/get-conversations';
import { headers } from 'next/headers';
import { unauthorized } from 'next/navigation';
import { io } from 'next/cache';
import { MailOpenIcon } from 'lucide-react';

import { Conversation } from './conversation';
import { ConversationList } from './conversation-list';
import { InboxFrame } from './inbox-frame';
import { InboxNotice } from './inbox-notice';
import { InboxTabs } from './inbox-tabs';
import { NoMessages } from './no-messages';
import { ConversationSkeleton } from './skeletons';

export type InboxSearchParams = Promise<{ conversation?: string; filter?: string }>;

export async function InboxPanes({ searchParams }: { searchParams: InboxSearchParams }) {
  await io(); // reading the session checks the current time
  const data = await auth.api.getSession({ headers: await headers() });
  if (!data) unauthorized();

  const [{ conversation: selectedId, filter }, conversations] = await Promise.all([
    searchParams,
    getConversations(data.user.id)
  ]);

  if (conversations.length === 0) return <NoMessages />;

  // The open conversation stays on the list of unread ones, although opening it marks it as read
  const visibleConversations =
    filter === 'unread'
      ? conversations.filter(({ id, isUnread }) => isUnread || id === selectedId)
      : conversations;

  return (
    <InboxFrame
      isConversationOpen={Boolean(selectedId)}
      list={
        <>
          <InboxTabs unreadCount={conversations.filter(({ isUnread }) => isUnread).length} />
          <ConversationList
            conversations={visibleConversations}
            selectedId={selectedId}
            filter={filter}
          />
        </>
      }
    >
      {selectedId ? (
        <Suspense key={selectedId} fallback={<ConversationSkeleton />}>
          <Conversation conversationId={selectedId} filter={filter} user={data.user} />
        </Suspense>
      ) : (
        <InboxNotice
          icon={MailOpenIcon}
          title="No message selected"
          description="Choose a message from the list to read it here."
        />
      )}
    </InboxFrame>
  );
}

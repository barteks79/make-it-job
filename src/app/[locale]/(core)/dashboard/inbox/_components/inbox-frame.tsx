import { useTranslations } from 'next-intl';
import { cn } from '@/lib/utils';

type InboxFrameProps = React.PropsWithChildren<{
  list: React.ReactNode;
  isConversationOpen: boolean;
  labels?: { list: string; content: string };
}>;

// Shows the list next to the conversation, or only one of them when there is no room for both
export function InboxFrame({
  list,
  isConversationOpen,
  labels,
  children
}: InboxFrameProps) {
  const t = useTranslations('Inbox');

  return (
    <div className="flex flex-1 min-h-0 rounded-xl bg-card shadow-raised overflow-hidden">
      <section
        aria-label={labels?.list ?? t('list')}
        className={cn(
          'flex-col w-full @2xl:w-72 @4xl:w-80 @5xl:w-90 shrink-0 min-h-0 @2xl:flex @2xl:border-r',
          isConversationOpen ? 'hidden' : 'flex'
        )}
      >
        {list}
      </section>

      <section
        aria-label={labels?.content ?? t('content')}
        className={cn(
          'flex-col flex-1 min-w-0 min-h-0 @2xl:flex',
          isConversationOpen ? 'flex' : 'hidden'
        )}
      >
        {children}
      </section>
    </div>
  );
}

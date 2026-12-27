import type { LucideIcon } from 'lucide-react';
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle
} from '@/components/ui/empty';

type InboxNoticeProps = React.PropsWithChildren<{
  icon: LucideIcon;
  title: string;
  description: string;
}>;

export function InboxNotice({ icon: Icon, title, description, children }: InboxNoticeProps) {
  return (
    <Empty>
      <EmptyHeader>
        <EmptyMedia variant="icon">
          <Icon />
        </EmptyMedia>
        <EmptyTitle>{title}</EmptyTitle>
        <EmptyDescription>{description}</EmptyDescription>
      </EmptyHeader>

      {children ? <EmptyContent>{children}</EmptyContent> : undefined}
    </Empty>
  );
}

import Link from 'next/link';
import { InboxIcon } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { InboxNotice } from './inbox-notice';

export function NoMessages() {
  return (
    <InboxNotice
      icon={InboxIcon}
      title="No messages yet"
      description="When a company answers your application, you will find its message here."
    >
      <Button asChild>
        <Link href="/dashboard/applications">See your applications</Link>
      </Button>
    </InboxNotice>
  );
}

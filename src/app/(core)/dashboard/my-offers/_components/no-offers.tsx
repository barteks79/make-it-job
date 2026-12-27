import Link from 'next/link';
import { ClipboardListIcon, PlusIcon } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { InboxNotice } from '../../inbox/_components/inbox-notice';

export function NoOffers() {
  return (
    <InboxNotice
      icon={ClipboardListIcon}
      title="No offers yet"
      description="Post an offer to see here how many people open it and who applies."
    >
      <Button asChild>
        <Link href="/dashboard/new-offer">
          <PlusIcon />
          New offer
        </Link>
      </Button>
    </InboxNotice>
  );
}

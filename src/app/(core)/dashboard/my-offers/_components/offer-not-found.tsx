import Link from 'next/link';
import { ClipboardListIcon } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { InboxNotice } from '../../inbox/_components/inbox-notice';

export function OfferNotFound() {
  return (
    <InboxNotice
      icon={ClipboardListIcon}
      title="Offer not found"
      description="It does not exist or belongs to another account."
    >
      <Button asChild variant="outline">
        <Link href="/dashboard/my-offers">Back to your offers</Link>
      </Button>
    </InboxNotice>
  );
}

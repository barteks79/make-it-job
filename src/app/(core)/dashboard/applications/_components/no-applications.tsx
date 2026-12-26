import Link from 'next/link';
import { BriefcaseBusinessIcon } from 'lucide-react';

import { Button } from '@/components/ui/button';
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle
} from '@/components/ui/empty';
import type { Application } from '@/db/schema';

export function NoApplications({ status }: { status: Application['status'] | undefined }) {
  return (
    <Empty className="py-20">
      <EmptyHeader>
        <EmptyMedia variant="icon">
          <BriefcaseBusinessIcon />
        </EmptyMedia>
        <EmptyTitle>
          {status ? `No ${status.toLowerCase()} applications` : 'No applications yet'}
        </EmptyTitle>
        <EmptyDescription>
          {status
            ? 'Applications with this status will show up here.'
            : 'Apply to an offer to keep track of it here.'}
        </EmptyDescription>
      </EmptyHeader>

      {status ? undefined : (
        <EmptyContent>
          <Button asChild>
            <Link href="/offers">Browse offers</Link>
          </Button>
        </EmptyContent>
      )}
    </Empty>
  );
}

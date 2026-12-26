import Link from 'next/link';
import { BookmarkIcon, SearchXIcon } from 'lucide-react';

import { Button } from '@/components/ui/button';
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle
} from '@/components/ui/empty';

export function NoBookmarks({ query }: { query: string }) {
  return (
    <Empty className="pb-24">
      <EmptyHeader>
        <EmptyMedia variant="icon">{query ? <SearchXIcon /> : <BookmarkIcon />}</EmptyMedia>
        <EmptyTitle className="max-w-full wrap-break-word">
          {query ? `No bookmarks match “${query}”` : 'No saved offers yet'}
        </EmptyTitle>
        <EmptyDescription>
          {query
            ? 'Try a job title, a company or a technology.'
            : 'Use the bookmark button next to an offer to keep it here for later.'}
        </EmptyDescription>
      </EmptyHeader>

      {query ? undefined : (
        <EmptyContent>
          <Button asChild>
            <Link href="/offers">Browse offers</Link>
          </Button>
        </EmptyContent>
      )}
    </Empty>
  );
}

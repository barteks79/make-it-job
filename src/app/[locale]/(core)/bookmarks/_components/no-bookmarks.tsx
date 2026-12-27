import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';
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
  const t = useTranslations('Bookmarks');

  return (
    <Empty className="pb-24">
      <EmptyHeader>
        <EmptyMedia variant="icon">{query ? <SearchXIcon /> : <BookmarkIcon />}</EmptyMedia>
        <EmptyTitle className="max-w-full wrap-break-word">
          {query ? t('noMatches', { query }) : t('empty')}
        </EmptyTitle>
        <EmptyDescription>
          {query
            ? t('noMatchesHint')
            : t('emptyHint')}
        </EmptyDescription>
      </EmptyHeader>

      {query ? undefined : (
        <EmptyContent>
          <Button asChild>
            <Link href="/offers">{t('browseOffers')}</Link>
          </Button>
        </EmptyContent>
      )}
    </Empty>
  );
}

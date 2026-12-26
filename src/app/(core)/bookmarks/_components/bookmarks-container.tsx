import { BookmarksList } from './bookmarks-list';
import { type GetUserBookmarks } from '@/lib/bookmark/get-user-bookmarks';

export async function BookmarksContainer({
  query,
  bookmarks,
  appliedPostIds
}: {
  query: string | undefined;
  bookmarks: GetUserBookmarks;
  appliedPostIds: Promise<string[]>;
}) {
  const [resolved, applied] = await Promise.all([bookmarks, appliedPostIds]);
  const filteredBookmarks = resolved.filter(bookmark => searchBookmark(bookmark, query));

  return <BookmarksList bookmarks={filteredBookmarks} appliedPostIds={applied} />;
}

function searchBookmark({ post }: Awaited<GetUserBookmarks>[number], query: string | undefined) {
  return `${post.position} ${post.experience} ${post.description}`
    .toLowerCase()
    .includes(query?.toLowerCase() || '');
}

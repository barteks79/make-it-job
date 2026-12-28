import { recordPostView } from '@/lib/post/record-post-view';

// Offers already counted since the page was loaded. Kept only in memory, so opening the same
// offer a few times in a row is one view also for somebody who is not signed in
const countedPostIds = new Set<string>();

// Only for the browser, because rendering or prefetching a page must not count as a view
export function countPostView(postId: string) {
  if (countedPostIds.has(postId)) return;

  countedPostIds.add(postId);
  recordPostView(postId).catch(() => {}); // no connection, the view is just not counted
}

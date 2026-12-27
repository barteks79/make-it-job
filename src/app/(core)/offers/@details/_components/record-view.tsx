'use client';

import { useEffect } from 'react';
import { recordPostView } from '@/lib/post/record-post-view';

// Runs in the browser, because rendering or prefetching a page must not count as a view
export function RecordView({ postId }: { postId: string }) {
  useEffect(() => {
    recordPostView(postId).catch(() => {}); // no connection, the view is just not counted
  }, [postId]);

  return null;
}

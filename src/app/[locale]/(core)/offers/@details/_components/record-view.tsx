'use client';

import { useEffect } from 'react';
import { countPostView } from '@/lib/post/count-post-view';

export function RecordView({ postId }: { postId: string }) {
  useEffect(() => countPostView(postId), [postId]);

  return null;
}

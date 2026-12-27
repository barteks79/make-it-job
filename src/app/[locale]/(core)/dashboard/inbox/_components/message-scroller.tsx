'use client';

import { useLayoutEffect, useRef } from 'react';
import { useTranslations } from 'next-intl';

type MessageScrollerProps = React.PropsWithChildren<{ messageCount: number }>;

// Starts at the beginning of the newest message, also after sending a reply
export function MessageScroller({ messageCount, children }: MessageScrollerProps) {
  const t = useTranslations('Inbox');
  const listRef = useRef<HTMLUListElement>(null);

  useLayoutEffect(() => {
    const list = listRef.current;
    const newestMessage = list?.lastElementChild;
    if (!list || !(newestMessage instanceof HTMLElement)) return;

    list.scrollTop = newestMessage.offsetTop - list.offsetTop;
  }, [messageCount]);

  return (
    <ul
      ref={listRef}
      tabIndex={0}
      aria-label={t('thread')}
      className="flex flex-col flex-1 min-h-0 divide-y divide-border overflow-y-auto scrollbar-thin outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring/60"
    >
      {children}
    </ul>
  );
}

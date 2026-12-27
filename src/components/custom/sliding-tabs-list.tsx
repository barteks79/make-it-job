'use client';

import { useLayoutEffect, useRef, useState } from 'react';

import { TabsList, TabsTrigger } from '@/components/ui/tabs';
import { cn } from '@/lib/utils';

type SlidingTabsListProps<T extends string> = {
  tabs: Readonly<T[]>;
  selected: NoInfer<T>;
  getLabel: (tab: T) => string;
  className?: string;
};

// Tabs with one highlight that slides to the selected tab. Use it inside <Tabs>
export function SlidingTabsList<T extends string>({
  tabs,
  selected,
  getLabel,
  className
}: SlidingTabsListProps<T>) {
  const listRef = useRef<HTMLDivElement>(null);
  const [highlight, setHighlight] = useState<{ left: number; width: number }>();

  useLayoutEffect(() => {
    const list = listRef.current;
    if (!list) return;

    function measure() {
      const tab = list?.querySelector<HTMLElement>('[role="tab"][data-state="active"]');
      if (tab) setHighlight({ left: tab.offsetLeft, width: tab.offsetWidth });
    }

    measure();

    // The widths change with the screen and after the font loads
    const observer = new ResizeObserver(measure);
    observer.observe(list);
    return () => observer.disconnect();
  }, [selected]);

  return (
    <TabsList ref={listRef} className={cn('relative isolate', className)}>
      {highlight ? (
        <span
          aria-hidden
          className="absolute inset-y-[3px] left-0 -z-10 rounded-md bg-background shadow-raised transition-[translate,width] duration-450 ease-out motion-reduce:transition-none dark:bg-input/60"
          style={{ width: highlight.width, translate: `${highlight.left}px` }}
        />
      ) : undefined}

      {tabs.map(tab => (
        <TabsTrigger
          key={tab}
          value={tab}
          className="cursor-pointer transition-colors duration-300 data-[state=active]:bg-transparent data-[state=active]:shadow-none dark:data-[state=active]:border-transparent dark:data-[state=active]:bg-transparent sm:px-3"
        >
          {getLabel(tab)}
        </TabsTrigger>
      ))}
    </TabsList>
  );
}

'use client';

import { useState } from 'react';

import { Tabs } from '@/components/ui/tabs';
import { SlidingTabsList } from '@/components/custom/sliding-tabs-list';
import { cn } from '@/lib/utils';
import type { DayActivity } from '@/lib/hiring/get-offer-activity';

type Metric = 'Views' | 'Applications';

const METRICS: Readonly<Metric[]> = ['Views', 'Applications'];
const LABELLED_DAYS = 7; // a date under every seventh bar

// One measure at a time, because there are many more views than applications
export function ActivityChart({ activity }: { activity: DayActivity[] }) {
  const [metric, setMetric] = useState<Metric>('Views');
  const [activeIdx, setActiveIdx] = useState<number>();

  const values = activity.map(({ views, applications }) =>
    metric === 'Views' ? views : applications
  );
  const total = values.reduce((sum, value) => sum + value, 0);
  const top = getScaleTop(Math.max(...values));
  const activeDay = activeIdx === undefined ? undefined : activity[activeIdx];

  function handlePointerMove(event: React.PointerEvent<HTMLDivElement>) {
    const { left, width } = event.currentTarget.getBoundingClientRect();
    const idx = Math.floor(((event.clientX - left) / width) * activity.length);
    setActiveIdx(Math.min(Math.max(idx, 0), activity.length - 1));
  }

  function handleKeyDown(event: React.KeyboardEvent<HTMLDivElement>) {
    const lastIdx = activity.length - 1;
    const current = activeIdx ?? lastIdx;
    const targets: Record<string, number> = {
      ArrowLeft: Math.max(current - 1, 0),
      ArrowRight: Math.min(current + 1, lastIdx),
      Home: 0,
      End: lastIdx
    };

    if (!(event.key in targets)) return;

    event.preventDefault();
    setActiveIdx(targets[event.key]);
  }

  return (
    <div className="flex flex-col gap-5 px-4 @2xl:px-5 py-4">
      <div className="flex flex-wrap justify-between items-center gap-3">
        <h2 className="text-sm font-medium">
          Last {activity.length} days
          <span className="font-normal text-muted-foreground"> · {formatCount(total, metric)}</span>
        </h2>

        <Tabs value={metric} onValueChange={value => setMetric(value as Metric)}>
          <SlidingTabsList tabs={METRICS} selected={metric} />
        </Tabs>
      </div>

      <div className="flex gap-3">
        <div
          aria-hidden
          className="flex flex-col justify-between items-end h-36 -my-2 py-0 box-content text-2xs text-muted-foreground tabular-nums"
        >
          <span>{top}</span>
          <span>{top / 2}</span>
          <span>0</span>
        </div>

        <div className="flex flex-col flex-1 gap-2 min-w-0">
          <div
            role="group"
            tabIndex={0}
            aria-label={`${metric} for each of the last ${activity.length} days. Use the arrow keys to read them`}
            onPointerMove={handlePointerMove}
            onPointerDown={handlePointerMove}
            onPointerLeave={() => setActiveIdx(undefined)}
            onFocus={event => {
              if (event.currentTarget.matches(':focus-visible')) setActiveIdx(activity.length - 1);
            }}
            onBlur={() => setActiveIdx(undefined)}
            onKeyDown={handleKeyDown}
            className="relative h-32 rounded-sm outline-none focus-visible:ring-2 focus-visible:ring-ring/60"
          >
            <div aria-hidden className="absolute inset-0 flex flex-col justify-between">
              <span className="border-t" />
              <span className="border-t" />
              <span className="border-t border-input" />
            </div>

            <ul className="relative flex h-full">
              {activity.map(({ day }, idx) => (
                <li
                  key={day}
                  className="flex flex-1 justify-center items-end px-px"
                >
                  <span className="sr-only">
                    {formatDay(day)}: {formatCount(values[idx], metric)}
                  </span>
                  <span
                    aria-hidden
                    style={{ height: `${(values[idx] / top) * 100}%` }}
                    className={cn(
                      'w-full max-w-6 rounded-t-sm bg-primary dark:bg-ring transition-[height,opacity] duration-450 ease-out motion-reduce:transition-none',
                      activeIdx === undefined || activeIdx === idx ? undefined : 'opacity-45'
                    )}
                  />
                </li>
              ))}
            </ul>

            {activeDay && activeIdx !== undefined ? (
              <div
                role="status"
                style={{
                  left: `${((activeIdx + 0.5) / activity.length) * 100}%`,
                  // Moves from the left to the right edge of the tooltip, so it never leaves the chart
                  translate: `${(-activeIdx / (activity.length - 1)) * 100}% 0`
                }}
                className="absolute -top-2 z-10 flex flex-col px-3 py-2 text-xs whitespace-nowrap rounded-lg bg-popover shadow-raised pointer-events-none"
              >
                <span className="text-sm font-semibold">
                  {formatCount(values[activeIdx], metric)}
                </span>
                <span className="text-muted-foreground">{formatDay(activeDay.day)}</span>
              </div>
            ) : undefined}
          </div>

          <div aria-hidden className="flex text-2xs text-muted-foreground">
            {activity.map(({ day }, idx) => (
              <span key={day} className="flex flex-1 justify-center w-0 whitespace-nowrap">
                {(activity.length - 1 - idx) % LABELLED_DAYS === 0 ? formatDay(day) : undefined}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// An even number, so the line in the middle is a whole number too
function getScaleTop(highest: number) {
  if (highest <= 4) return 4;

  const magnitude = 10 ** Math.floor(Math.log10(highest));
  const step = [1, 2, 4, 6, 8, 10].find(value => value * magnitude >= highest) ?? 10;
  return Math.max(step * magnitude, 6);
}

function formatCount(count: number, metric: Metric) {
  const noun = metric.toLowerCase();
  return `${count} ${count === 1 ? noun.slice(0, -1) : noun}`;
}

const formatDay = (day: string) =>
  new Date(day).toLocaleDateString('en-US', { month: 'short', day: 'numeric', timeZone: 'UTC' });

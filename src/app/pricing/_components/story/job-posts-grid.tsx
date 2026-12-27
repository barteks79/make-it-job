import type { CSSProperties } from 'react';

import { JOB_POST_LIMITS, PLANS, type PlanId } from '@/config/pricing';
import { cn } from '@/lib/utils';

const TILE_COLORS: Readonly<Record<PlanId, string>> = {
  free: 'bg-foreground',
  premium: 'bg-primary',
  business: 'bg-cyan-500 dark:bg-cyan-400'
};

// When the tiles of a plan show up, in percent of the time the section is on the screen
const TILE_RANGES: Readonly<Record<PlanId, { from: number; to: number }>> = {
  free: { from: 26, to: 28 },
  premium: { from: 31, to: 38 },
  business: { from: 41, to: 58 }
};

const TILES = Array.from({ length: JOB_POST_LIMITS.business }, (_, index) => getTile(index));

// One tile is one job post: the first is free, the first row is Premium, all are Business
export function JobPostsGrid() {
  return (
    <section className="scene grid items-center gap-10 max-w-6xl mx-auto px-4 md:px-10 py-16 md:py-28 lg:grid-cols-2 lg:gap-20 [--phase:cover]">
      <div className="flex flex-col gap-8">
        <header className="flex flex-col gap-3 scroll-rise">
          <h2 className="font-display text-3xl md:text-5xl font-medium tracking-[-0.035em] text-balance">
            Hiring? Your first post is free
          </h2>
          <p className="max-w-md text-lg text-muted-foreground text-pretty">
            Start with one offer and see who applies. When your team grows, your plan can grow with
            it.
          </p>
        </header>

        <dl className="flex flex-col divide-y divide-border">
          {PLANS.map(({ id, name }) => (
            <div
              key={id}
              className="flex items-center gap-3 py-3 scene-[light-up]"
              style={getRangeStyle(TILE_RANGES[id].from - 2, TILE_RANGES[id].from + 2)}
            >
              <span aria-hidden className={cn('size-3 rounded-[4px]', TILE_COLORS[id])} />
              <dt className="flex-1">{name}</dt>
              <dd className="font-medium tabular-nums">{getLimitLabel(id)}</dd>
            </div>
          ))}
        </dl>
      </div>

      <div aria-hidden className="scroll-rise grid grid-cols-10 gap-1.5 md:gap-2 w-full max-w-lg mx-auto">
        {TILES.map(({ planId, from }, index) => (
          <span key={index} className="aspect-square rounded-md bg-secondary">
            <span
              className={cn(
                'block size-full rounded-md scene-[appear] [--scale:0.2]',
                TILE_COLORS[planId]
              )}
              style={getRangeStyle(from, from + 3)}
            />
          </span>
        ))}
      </div>
    </section>
  );
}

function getTile(index: number) {
  const { free, premium, business } = JOB_POST_LIMITS;
  const [planId, start, end]: [PlanId, number, number] =
    index < free
      ? ['free', 0, free]
      : index < premium
        ? ['premium', free, premium]
        : ['business', premium, business];

  const { from, to } = TILE_RANGES[planId];

  return { planId, from: from + ((index - start) / (end - start)) * (to - from) };
}

function getRangeStyle(from: number, to: number) {
  return { '--from': `${from.toFixed(1)}%`, '--to': `${to.toFixed(1)}%` } as CSSProperties;
}

function getLimitLabel(planId: PlanId) {
  const limit = JOB_POST_LIMITS[planId];
  return planId === 'free' ? `${limit} job post` : `${limit} job posts per month`;
}

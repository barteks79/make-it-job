'use client';

import { useRef, type CSSProperties } from 'react';
import { useCheckpoints } from '@/hooks/use-checkpoints';

import { JOURNEY_STEPS } from '@/config/pricing-story';

// The last stage stays on the screen a little longer, in distances between two checkpoints
const HOLD = 0.7;
const LENGTH = { '--length': JOURNEY_STEPS.length - 1 + HOLD } as CSSProperties;

// Tells its content which stage is on, see src/app/journey.css
export function JourneyStage({ children }: React.PropsWithChildren) {
  const sectionRef = useRef<HTMLElement>(null);
  const stage = useCheckpoints(sectionRef, JOURNEY_STEPS.length, HOLD);

  return (
    <section
      ref={sectionRef}
      data-stage={stage}
      style={LENGTH}
      className="relative overflow-x-clip [--step:60svh] pointer-coarse:[--step:24svh] staged:h-[calc(100svh+var(--step)*var(--length))] staged:-mt-[12svh]"
    >
      {/* On touch screens the browser itself stops the page at every checkpoint. They are closer
          to each other there, so a short swipe is enough */}
      <div aria-hidden className="absolute inset-0 hidden pointer-events-none staged:block">
        {JOURNEY_STEPS.map(({ title }) => (
          <span key={title} className="block h-(--step) snap-start snap-always" />
        ))}
      </div>

      {children}
    </section>
  );
}

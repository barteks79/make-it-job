'use client';

import { useEffect, useRef, useState } from 'react';

// Longer than the longest entrance together with its delay
const PLAY_TIME = 3000;

// Plays the entrances of its descendants once, see src/app/reveal.css.
// Don't put one inside another, the outer one would start both
export function Reveal({ children, className }: React.PropsWithChildren<{ className?: string }>) {
  const ref = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<'waiting' | 'playing' | 'done'>('waiting');

  useEffect(() => {
    if (state === 'done' || !ref.current) return;

    if (state === 'playing') {
      const timeout = setTimeout(() => setState('done'), PLAY_TIME);
      return () => clearTimeout(timeout);
    }

    const observer = new IntersectionObserver(
      entries => {
        // A slow browser can deliver a few changes at once, so all of them count
        if (entries.some(entry => entry.isIntersecting)) setState('playing');
      },
      { rootMargin: '0px 0px -18% 0px' }
    );

    observer.observe(ref.current);
    return () => observer.disconnect();
  }, [state]);

  return (
    <div ref={ref} data-reveal={state} className={className}>
      {children}
    </div>
  );
}

'use client';

import { useRef } from 'react';
import { useSpotlight } from '@/hooks/use-spotlight';

import { cn } from '@/lib/utils';

// Light that follows the cursor on a card. The card has to be `relative isolate`, so the light
// stays between its background and its content. `isMoving` is for cards that move on their own,
// not only with the page. Decoration only
export function Spotlight({
  isMoving = false,
  className
}: {
  isMoving?: boolean;
  className?: string;
}) {
  const lightRef = useRef<HTMLSpanElement>(null);
  useSpotlight(lightRef, isMoving);

  return (
    <span
      ref={lightRef}
      aria-hidden
      className={cn(
        'absolute inset-0 -z-10 rounded-[inherit] opacity-0 pointer-events-none transition-opacity duration-500 [--spotlight:color-mix(in_oklab,var(--primary)_35%,var(--ribbon-end))] data-lit:opacity-100 motion-reduce:hidden',
        className
      )}
    >
      <span className="spotlight-glow absolute inset-0 rounded-[inherit]" />
      <span className="spotlight-edge absolute inset-0 rounded-[inherit]" />
    </span>
  );
}

'use client';

import { useEffect, useRef } from 'react';
import { cn } from '@/lib/utils';

type Point = { x: number; y: number };

// All spotlights of the page share one set of listeners
const lights = new Set<HTMLElement>();
let cursor: Point | undefined;
let frame = 0;

// Light that follows the cursor on a card. The card has to be `relative isolate`, so the light
// stays between its background and its content. Decoration for a mouse only
export function Spotlight({
  hasPixels = false,
  className
}: {
  hasPixels?: boolean;
  className?: string;
}) {
  const lightRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const light = lightRef.current;
    if (!light || !window.matchMedia('(hover: hover)').matches) return;

    if (lights.size === 0) startFollowing();
    lights.add(light);

    return () => {
      lights.delete(light);
      if (lights.size === 0) stopFollowing();
    };
  }, []);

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
      {hasPixels ? (
        <span className="spotlight-pixels absolute inset-0 rounded-[inherit]" />
      ) : undefined}
      <span className="spotlight-edge absolute inset-0 rounded-[inherit]" />
    </span>
  );
}

function startFollowing() {
  window.addEventListener('pointermove', handlePointerMove, { passive: true });
  // The page scrolls inside its own element, so the event has to be caught on the way down
  window.addEventListener('scroll', requestUpdate, { capture: true, passive: true });
  document.documentElement.addEventListener('pointerleave', handlePointerLeave);
}

function stopFollowing() {
  window.removeEventListener('pointermove', handlePointerMove);
  window.removeEventListener('scroll', requestUpdate, { capture: true });
  document.documentElement.removeEventListener('pointerleave', handlePointerLeave);
  cancelAnimationFrame(frame);
  frame = 0;
  cursor = undefined;
}

function handlePointerMove({ pointerType, clientX, clientY }: PointerEvent) {
  if (pointerType === 'touch') return;
  cursor = { x: clientX, y: clientY };
  requestUpdate();
}

function handlePointerLeave() {
  cursor = undefined;
  requestUpdate();
}

function requestUpdate() {
  if (frame === 0) frame = requestAnimationFrame(updateLights);
}

function updateLights() {
  frame = 0;

  // Where the cursor left the window the light only fades out
  if (!cursor) return lights.forEach(light => light.removeAttribute('data-lit'));

  const { x, y } = cursor;
  // All sizes are read before anything is changed, so the browser counts the layout once
  const places = [...lights].map(light => ({ light, box: light.getBoundingClientRect() }));

  for (const { light, box } of places) {
    light.style.setProperty('--x', `${Math.round(x - box.left)}px`);
    light.style.setProperty('--y', `${Math.round(y - box.top)}px`);
    light.setAttribute('data-lit', '');
  }
}

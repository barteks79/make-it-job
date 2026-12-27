import { useEffect, type RefObject } from 'react';

type Point = { x: number; y: number };

// All lit elements of the page share one set of listeners
const lights = new Set<HTMLElement>();
let cursor: Point | undefined;
let frame = 0;

// Keeps `--x` and `--y` of the element at the place of the cursor, for the utilities from
// spotlight.css, and sets `data-lit` while the cursor is in the window. For a mouse only
export function useSpotlight(ref: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const light = ref.current;
    if (!light || !window.matchMedia('(hover: hover)').matches) return;

    if (lights.size === 0) startFollowing();
    lights.add(light);

    return () => {
      lights.delete(light);
      if (lights.size === 0) stopFollowing();
    };
  }, [ref]);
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

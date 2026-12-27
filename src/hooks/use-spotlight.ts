import { useEffect, type RefObject } from 'react';

type Point = { x: number; y: number };

const LIGHT_REACH = 224; // pixels, as in spotlight.css

// All lit elements of the page share one set of listeners. The value says if the element moves
// on its own
const lights = new Map<HTMLElement, boolean>();
let cursor: Point | undefined;
let frame = 0;

// Keeps `--x` and `--y` of the element at the place of the cursor, for the utilities from
// spotlight.css, and sets `data-lit` while the cursor is in the window. For a mouse only
export function useSpotlight(ref: RefObject<HTMLElement | null>, isMoving = false) {
  useEffect(() => {
    const light = ref.current;
    if (!light || !window.matchMedia('(hover: hover)').matches) return;

    if (lights.size === 0) startFollowing();
    lights.set(light, isMoving);

    return () => {
      lights.delete(light);
      if (lights.size === 0) stopFollowing();
    };
  }, [ref, isMoving]);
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
  if (!cursor) return lights.forEach((_, light) => light.removeAttribute('data-lit'));

  const { x, y } = cursor;
  // All sizes are read before anything is changed, so the browser counts the layout once
  const places = [...lights].map(([light, isMoving]) => ({
    light,
    isMoving,
    box: light.getBoundingClientRect(),
    width: light.offsetWidth,
    height: light.offsetHeight
  }));

  for (const { light, box, width, height } of places) {
    if (box.width === 0 || box.height === 0) continue;

    // A card that is scaled or turned in 3D looks smaller than it is
    light.style.setProperty('--x', `${Math.round(((x - box.left) / box.width) * width)}px`);
    light.style.setProperty('--y', `${Math.round(((y - box.top) / box.height) * height)}px`);
    light.setAttribute('data-lit', '');
  }

  // A moving card slides away from under a cursor that stands still
  if (places.some(({ isMoving, box }) => isMoving && isNear(box, { x, y }))) requestUpdate();
}

function isNear({ left, right, top, bottom }: DOMRect, { x, y }: Point) {
  return (
    x > left - LIGHT_REACH &&
    x < right + LIGHT_REACH &&
    y > top - LIGHT_REACH &&
    y < bottom + LIGHT_REACH
  );
}

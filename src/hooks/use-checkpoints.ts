import { useEffect, useState, type RefObject } from 'react';

// The same condition as the `staged` variant in journey.css
const STAGED_QUERY = '(prefers-reduced-motion: no-preference) and (min-height: 40rem)';

const GESTURE_GAP = 160; // ms without a wheel event that end a gesture
const SETTLE_TIME = 300; // ms the page can still move after the last wheel event
const STAGE_TIME = 800; // ms a stage gets before the next one can start
const STEP_DISTANCE = 24; // pixels of scrolling that are enough for the next stage
const LINE_HEIGHT = 40; // pixels, for browsers that count the wheel in lines

// Stages of a section that is taller than the screen and has `sticky` content. Returns 0 before
// the section comes, then the number of the current stage. One movement of the wheel or two
// fingers changes the stage by one, however strong it is, and the page rests only at the
// checkpoints. Other ways of scrolling (a scrollbar, keys) choose the nearest stage
export function useCheckpoints(ref: RefObject<HTMLElement | null>, count: number) {
  const [stage, setStage] = useState(0);

  useEffect(() => {
    const section = ref.current;
    const scroller = section ? getScroller(section) : undefined;
    if (!section || !scroller) return;

    const query = window.matchMedia(STAGED_QUERY);

    let speeds: number[] = [];
    let distance = 0;
    let lastWheel = -Infinity;
    let readyAt = 0;
    let isArmed = false; // the gesture can still change the stage
    let isComing = false; // the gesture began outside the section
    let isLeaving = false; // the gesture scrolls the page away from the section
    let held: number | undefined; // the checkpoint the page is kept at
    let lastTop = scroller.scrollTop;

    function measure() {
      const start =
        section!.getBoundingClientRect().top -
        scroller!.getBoundingClientRect().top +
        scroller!.scrollTop;
      const end = start + section!.offsetHeight - scroller!.clientHeight;

      return { start, end, step: (end - start) / (count - 1) };
    }

    function goTo(index: number) {
      const { start, step } = measure();
      held = index;
      // The content is pinned, so the jump itself can't be seen
      scroller!.scrollTo({ top: start + index * step, behavior: 'instant' });
      setStage(index + 1);
    }

    // A gesture that brings the section in goes no further than its first checkpoint, or the last
    // one when it comes from below
    function stopAtEntrance(index: number) {
      isComing = false;
      isArmed = false;
      readyAt = performance.now() + STAGE_TIME;
      goTo(index);
    }

    function handleWheel(event: WheelEvent) {
      if (event.ctrlKey || Math.abs(event.deltaX) > Math.abs(event.deltaY)) return;
      if (!query.matches || event.deltaY === 0) return;

      const now = performance.now();
      const delta = getPixels(event, scroller!.clientHeight);
      const isNew = now - lastWheel > GESTURE_GAP;
      lastWheel = now;

      if (isNew) {
        speeds = [];
        distance = 0;
        isArmed = true;
        isLeaving = false;
        isComing = false;
        held = undefined;
      }

      speeds = [...speeds, Math.abs(delta)].slice(-9);
      if (isLeaving) return;

      const { start, end, step } = measure();
      const { scrollTop } = scroller!;

      if (scrollTop < start - 1 || scrollTop > end + 1) {
        isComing = true;
        return;
      }

      if (isComing) stopAtEntrance(delta > 0 ? 0 : count - 1);

      const index = held ?? Math.round((scrollTop - start) / step);
      const next = index + Math.sign(delta);

      if (now >= readyAt && !isArmed && isSpeedingUp(speeds)) {
        isArmed = true;
        distance = 0;
      }

      const canMove = isArmed && now >= readyAt;

      if (canMove && (next < 0 || next >= count)) {
        isLeaving = true;
        held = undefined;
        return;
      }

      // Not possible when the gesture began outside, then `handleScroll` keeps the page in place
      if (event.cancelable) event.preventDefault();
      held = index;
      if (!canMove) return;

      distance += delta;
      if (Math.abs(distance) < STEP_DISTANCE) return;

      isArmed = false;
      distance = 0;
      readyAt = now + STAGE_TIME;
      goTo(next);
    }

    function handleScroll() {
      if (!query.matches) return;

      const { start, end, step } = measure();
      const top = scroller!.scrollTop;
      const isWheel = performance.now() - lastWheel < SETTLE_TIME;

      if (isWheel && isComing) {
        if (lastTop < start - 1 && top >= start) stopAtEntrance(0);
        if (lastTop > end + 1 && top <= end) stopAtEntrance(count - 1);
      }

      lastTop = top;

      if (isWheel && held !== undefined) {
        if (Math.abs(top - (start + held * step)) > 1) goTo(held);
        lastTop = scroller!.scrollTop;
        return;
      }

      const index = Math.round((top - start) / step);
      const isBefore = top < start - scroller!.clientHeight * 0.4;
      setStage(isBefore ? 0 : Math.min(Math.max(index, 0), count - 1) + 1);
    }

    handleScroll();
    scroller.addEventListener('wheel', handleWheel, { passive: false });
    scroller.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll);

    return () => {
      scroller.removeEventListener('wheel', handleWheel);
      scroller.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, [ref, count]);

  return stage;
}

// The page does not scroll in the body, but in one of its elements
function getScroller(element: HTMLElement) {
  let parent = element.parentElement;
  while (parent && !/auto|scroll/.test(getComputedStyle(parent).overflowY))
    parent = parent.parentElement;

  return parent;
}

function getPixels({ deltaY, deltaMode }: WheelEvent, pageHeight: number) {
  if (deltaMode === WheelEvent.DOM_DELTA_LINE) return deltaY * LINE_HEIGHT;
  if (deltaMode === WheelEvent.DOM_DELTA_PAGE) return deltaY * pageHeight;
  return deltaY;
}

// After a swipe the page glides on with smaller and smaller events. When they stop shrinking, it
// is a new swipe or a wheel that is still being turned
function isSpeedingUp(speeds: number[]) {
  if (speeds.length < 9) return false;

  const recent = getAverage(speeds.slice(-3));
  return recent >= 8 && recent >= getAverage(speeds.slice(0, 6));
}

function getAverage(values: number[]) {
  return values.reduce((sum, value) => sum + value, 0) / values.length;
}

'use client';

import { useEffect, useRef } from 'react';
import { useTheme } from 'next-themes';
import { cn } from '@/lib/utils';

type RibbonShape = 'hero' | 'closing';
type Point = { x: number; y: number };

// The middle of the ribbon, as a part of the width and height of the canvas. It keeps
// away from the text next to it
const RIBBON_PATHS: Readonly<Record<RibbonShape, { wide: Point[]; narrow: Point[] }>> = {
  hero: {
    wide: [
      { x: 0.52, y: -0.3 },
      { x: 0.74, y: 0 },
      { x: 0.93, y: 0.3 },
      { x: 0.94, y: 0.62 },
      { x: 0.66, y: 0.92 },
      { x: 0.25, y: 0.94 },
      { x: -0.1, y: 0.78 }
    ],
    narrow: [
      { x: 0.35, y: -0.08 },
      { x: 0.85, y: 0.04 },
      { x: 1.05, y: 0.2 },
      { x: 1.02, y: 0.45 },
      { x: 0.6, y: 0.8 },
      { x: -0.2, y: 0.95 }
    ]
  },
  closing: {
    wide: [
      { x: -0.08, y: 0.62 },
      { x: 0.2, y: 0.38 },
      { x: 0.45, y: 0.5 },
      { x: 0.7, y: 0.36 },
      { x: 1.08, y: 0.6 }
    ],
    narrow: [
      { x: -0.2, y: 0.6 },
      { x: 0.25, y: 0.4 },
      { x: 0.65, y: 0.5 },
      { x: 1.2, y: 0.38 }
    ]
  }
};

const LINES = 34;
const SAMPLES = 160;
const SMOOTHING = 18;
const PULSES = 14;
const PULSE_LENGTH = 10;

// Decoration: a slowly twisting ribbon of lines with signals running along them
export function SignalRibbon({ shape, className }: { shape: RibbonShape; className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { resolvedTheme } = useTheme();

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext('2d');
    if (!canvas || !context) return;

    const isStill = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const styles = getComputedStyle(canvas);
    const colors = {
      start: styles.getPropertyValue('--primary'),
      end: styles.getPropertyValue('--ribbon-end'),
      pulse: resolvedTheme === 'light' ? styles.getPropertyValue('--primary') : 'white'
    };

    let frame = 0;
    let time = 0;
    let lastTimestamp: number | undefined;
    let spine: ReturnType<typeof getSpine> = [];

    function draw() {
      drawRibbon(context!, { spine, colors, time, width: canvas!.clientWidth });
    }

    function animate(timestamp: number) {
      // Long breaks, such as a hidden tab, do not move the ribbon forward
      time += Math.min(timestamp - (lastTimestamp ?? timestamp), 50) / 1000;
      lastTimestamp = timestamp;
      draw();
      frame = requestAnimationFrame(animate);
    }

    const resizeObserver = new ResizeObserver(() => {
      const { clientWidth: width, clientHeight: height } = canvas;
      const scale = Math.min(window.devicePixelRatio, 2);
      canvas.width = width * scale;
      canvas.height = height * scale;
      context.setTransform(scale, 0, 0, scale, 0, 0);
      spine = getSpine(RIBBON_PATHS[shape][width < 768 ? 'narrow' : 'wide'], width, height);
      draw();
    });

    const visibilityObserver = new IntersectionObserver(entries => {
      cancelAnimationFrame(frame);
      lastTimestamp = undefined;
      if (entries.at(-1)?.isIntersecting && !isStill) frame = requestAnimationFrame(animate);
    });

    resizeObserver.observe(canvas);
    visibilityObserver.observe(canvas);

    return () => {
      cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      visibilityObserver.disconnect();
    };
  }, [shape, resolvedTheme]);

  return (
    <div
      aria-hidden
      className={cn(
        'overflow-clip pointer-events-none',
        shape === 'hero'
          ? 'mask-[linear-gradient(black_75%,transparent)]'
          : 'mask-[linear-gradient(transparent,black_30%,black_70%,transparent)]',
        className
      )}
    >
      <div className="absolute -top-40 right-[-10%] w-3/5 h-120 rounded-full bg-primary opacity-15 blur-[8rem] dark:opacity-35" />
      <canvas ref={canvasRef} className="absolute inset-0 size-full" />
    </div>
  );
}

// Points along the path, each with the direction across the ribbon
function getSpine(path: Point[], width: number, height: number) {
  const points = Array.from({ length: SAMPLES + 1 }, (_, index) => {
    const { x, y } = getCurvePoint(path, (index / SAMPLES) * (path.length - 1));
    return { x: x * width, y: y * height };
  });

  // Averaging evens out the bends, sharp ones would make the lines cross
  const smoothPoints = smooth(smooth(smooth(points)));

  return smoothPoints.map((point, index) => {
    const previous = smoothPoints[Math.max(index - 1, 0)];
    const next = smoothPoints[Math.min(index + 1, SAMPLES)];
    const length = Math.hypot(next.x - previous.x, next.y - previous.y) || 1;

    return {
      ...point,
      acrossX: -(next.y - previous.y) / length,
      acrossY: (next.x - previous.x) / length
    };
  });
}

function smooth(points: Point[]): Point[] {
  return points.map((_, index) => {
    // The same number of points on both sides, so the ends stay where they are
    const reach = Math.min(SMOOTHING, index, points.length - 1 - index);
    const nearby = points.slice(index - reach, index + reach + 1);

    return {
      x: nearby.reduce((sum, { x }) => sum + x, 0) / nearby.length,
      y: nearby.reduce((sum, { y }) => sum + y, 0) / nearby.length
    };
  });
}

// Catmull-Rom spline: a smooth curve through all points of the path
function getCurvePoint(path: Point[], position: number): Point {
  const index = Math.min(Math.floor(position), path.length - 2);
  const t = position - index;
  const [a, b, c, d] = [-1, 0, 1, 2].map(
    offset => path[Math.min(Math.max(index + offset, 0), path.length - 1)]
  );

  const blend = (p0: number, p1: number, p2: number, p3: number) =>
    0.5 *
    (2 * p1 +
      (p2 - p0) * t +
      (2 * p0 - 5 * p1 + 4 * p2 - p3) * t ** 2 +
      (3 * p1 - p0 - 3 * p2 + p3) * t ** 3);

  return { x: blend(a.x, b.x, c.x, d.x), y: blend(a.y, b.y, c.y, d.y) };
}

type RibbonFrame = {
  spine: ReturnType<typeof getSpine>;
  colors: { start: string; end: string; pulse: string };
  time: number;
  width: number;
};

function drawRibbon(
  context: CanvasRenderingContext2D,
  { spine, colors, time, width }: RibbonFrame
) {
  context.clearRect(0, 0, context.canvas.width, context.canvas.height);
  if (spine.length === 0) return;

  const halfWidth = Math.min(Math.max(width * 0.08, 48), 115);
  const gradient = context.createLinearGradient(width * 0.35, 0, width, 0);
  gradient.addColorStop(0, colors.start);
  gradient.addColorStop(1, colors.end);

  // `side` goes from one edge of the ribbon (-1) to the other (1). The lines turn one
  // after another, so the ribbon never squeezes into a single point
  function getPoint(sample: number, side: number) {
    const current = spine[Math.floor(sample)];
    const next = spine[Math.ceil(sample)];
    const mix = (key: keyof typeof current) =>
      current[key] + (next[key] - current[key]) * (sample % 1);
    const turn = (sample / SAMPLES) * 7 + time * 0.22;
    const offset = halfWidth * (side * Math.cos(turn) + 0.45 * Math.sin(turn + side * 1.7));
    return [mix('x') + mix('acrossX') * offset, mix('y') + mix('acrossY') * offset] as const;
  }

  function strokeLine(side: number, from: number, to: number) {
    context.beginPath();
    for (let sample = from; sample <= to; sample++) context.lineTo(...getPoint(sample, side));
    context.stroke();
  }

  context.strokeStyle = gradient;
  context.lineWidth = 1;
  for (let line = 0; line < LINES; line++) {
    const side = (line / (LINES - 1)) * 2 - 1;
    context.globalAlpha = 0.35 + 0.5 * Math.abs(side);
    strokeLine(side, 0, SAMPLES);
  }

  context.strokeStyle = colors.pulse;
  context.lineWidth = 1.75;
  context.lineCap = 'round';
  for (let pulse = 0; pulse < PULSES; pulse++) {
    // Spread over the lines and the length of the ribbon, always in the same way
    const side = (((pulse * 13) % LINES) / (LINES - 1)) * 2 - 1;
    const progress = (time * (0.035 + (pulse % 4) * 0.01) + pulse * 0.618) % 1;
    const head = progress * (SAMPLES - PULSE_LENGTH) + PULSE_LENGTH;

    for (let step = 0; step < PULSE_LENGTH; step++) {
      context.globalAlpha = (1 - step / PULSE_LENGTH) * 0.9;
      strokeLine(side, head - step - 1, head - step);
    }
  }
}

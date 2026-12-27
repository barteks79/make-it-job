import { cn } from '@/lib/utils';

type StrandsProps = {
  // One curve for each line, in percent of the parent box
  paths: string[];
  // The part of the parent box to draw, in percent. The lines are cut off outside of it
  area: { x: number; y: number; width: number; height: number };
  // Direction in which the lines are revealed and their colour changes
  direction: 'right' | 'down';
  className?: string;
};

// A bundle of thin lines. The drawing is stretched to the size of its box and the strokes
// keep their width, so the ends of the lines stay next to elements positioned in percent.
//
// The lines are revealed by sliding a window with a soft edge over them: the window moves in
// and the drawing moves the opposite way by the same distance, so the lines stay in place.
// Only transforms change, so the browser draws the lines once and not in every frame
export function Strands({ paths, area, direction, className }: StrandsProps) {
  const gradientId = `strands-${direction}`;
  const isRight = direction === 'right';

  return (
    <div
      aria-hidden
      className={cn('absolute -z-10 overflow-hidden pointer-events-none', className)}
      style={{
        left: `${area.x}%`,
        top: `${area.y}%`,
        width: `${area.width}%`,
        height: `${area.height}%`
      }}
    >
      {/* A quarter longer than the box, so its soft edge ends up outside */}
      <div
        className={cn(
          'overflow-hidden',
          isRight
            ? 'w-[125%] h-full mask-[linear-gradient(to_right,black_80%,transparent)] motion-safe:animate-strands-window-right'
            : 'w-full h-[125%] mask-[linear-gradient(to_bottom,black_80%,transparent)] motion-safe:animate-strands-window-down'
        )}
      >
        <svg
          viewBox={`${area.x} ${area.y} ${area.width} ${area.height}`}
          preserveAspectRatio="none"
          fill="none"
          className={
            isRight
              ? 'w-4/5 h-full motion-safe:animate-strands-drawing-right'
              : 'w-full h-4/5 motion-safe:animate-strands-drawing-down'
          }
        >
          <defs>
            <linearGradient
              id={gradientId}
              gradientUnits="userSpaceOnUse"
              x1="0"
              y1="0"
              x2={isRight ? 45 : 0}
              y2={isRight ? 0 : 70}
            >
              <stop stopColor="var(--color-primary)" />
              <stop offset="1" stopColor="var(--color-cyan-400)" />
            </linearGradient>
          </defs>

          <g stroke={`url(#${gradientId})`}>
            {paths.map(path => (
              <path key={path} d={path} vectorEffect="non-scaling-stroke" />
            ))}
          </g>
        </svg>
      </div>
    </div>
  );
}

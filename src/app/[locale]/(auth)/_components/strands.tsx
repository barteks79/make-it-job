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
// The lines are revealed by sliding a mask with a soft edge over them. Only the mask moves. An
// earlier version moved the drawing against a moving window, and the lines shook in browsers
// which don't keep two animations in the same place in every frame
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
      {/* The mask is a quarter longer than the box, so its soft edge ends up outside */}
      <div
        className={cn(
          'size-full mask-no-repeat',
          isRight
            ? 'mask-[linear-gradient(to_right,black_80%,transparent)] mask-size-[125%_100%] motion-safe:animate-strands-right'
            : 'mask-[linear-gradient(to_bottom,black_80%,transparent)] mask-size-[100%_125%] motion-safe:animate-strands-down'
        )}
      >
        {/* On its own layer, so the lines are not drawn again when the mask moves */}
        <svg
          viewBox={`${area.x} ${area.y} ${area.width} ${area.height}`}
          preserveAspectRatio="none"
          fill="none"
          className="size-full will-change-transform"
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

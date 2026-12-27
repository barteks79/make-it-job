import { cn } from '@/lib/utils';

type StrandsProps = {
  // One curve for each line, in percent of the parent box
  paths: string[];
  // Direction of the gradient, the same as the direction of the lines
  direction: 'right' | 'down';
  className?: string;
};

// A bundle of thin lines. The box is stretched to the size of its parent and the strokes
// keep their width, so the ends of the lines stay next to elements positioned in percent
export function Strands({ paths, direction, className }: StrandsProps) {
  const gradientId = `strands-${direction}`;

  return (
    <svg
      aria-hidden
      viewBox="0 0 100 100"
      preserveAspectRatio="none"
      fill="none"
      className={cn('absolute inset-0 -z-10 size-full pointer-events-none', className)}
    >
      <defs>
        <linearGradient
          id={gradientId}
          gradientUnits="userSpaceOnUse"
          x1="0"
          y1="0"
          x2={direction === 'right' ? 45 : 0}
          y2={direction === 'right' ? 0 : 70}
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
  );
}

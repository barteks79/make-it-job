import { LOGO_MARK } from '@/config/logo';
import { cn } from '@/lib/utils';

type LogoProps = { size?: keyof typeof SIZES };

// The mark with the name of the app next to it
export function Logo({ size = 'default' }: LogoProps) {
  const { mark, name } = SIZES[size];

  return (
    <span className="flex items-center gap-2 text-foreground">
      <LogoMark className={mark} />
      <span className={cn('font-display leading-none font-semibold', name)}>
        Make<span className="text-primary dark:text-ribbon-end">IT</span>Job
      </span>
    </span>
  );
}

// The background is CSS, because an SVG gradient needs an id and the logo can be on a page twice
function LogoMark({ className }: { className?: string }) {
  const { viewBox, letter, square, colors } = LOGO_MARK;

  return (
    <svg
      aria-hidden
      viewBox={viewBox}
      className={cn('shrink-0 rounded-[25%]', className)}
      style={{ backgroundImage: `linear-gradient(${colors.top}, ${colors.bottom})` }}
    >
      <path d={letter} fill={colors.letter} />
      <path d={square} fill={colors.square} />
    </svg>
  );
}

const SIZES = {
  // For the navigation, where only the mark fits next to the buttons on the narrowest phones
  default: { mark: 'size-7', name: 'text-xl max-[23rem]:sr-only' },
  lg: { mark: 'size-8', name: 'text-2xl' }
} as const;

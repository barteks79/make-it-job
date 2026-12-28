type Digit = keyof typeof DIGITS;

// Each digit is 5 squares wide and 7 squares high
const DIGITS = {
  0: ['#####', '#####', '##.##', '##.##', '##.##', '#####', '#####'],
  1: ['.###.', '####.', '.###.', '.###.', '.###.', '#####', '#####'],
  4: ['##.##', '##.##', '##.##', '#####', '#####', '...##', '...##'],
  5: ['#####', '#####', '##...', '#####', '...##', '#####', '#####']
} as const;

// Corners that fell off, with the place where they landed. Without more of them 5 looks like S
const LOOSE_PIXELS = [
  { x: 6, y: 0, landed: { x: 4.6, y: -1.7 } },
  { x: 16, y: 6, landed: { x: 18.3, y: 6.5 } }
] as const;

const DIGIT_STEP = 6;
const ROWS = 7;
const PIXEL_SIZE = 0.86;

// The number of an error, such as 404, put together from squares
export function PixelCode({ digits }: { digits: readonly Digit[] }) {
  const columns = digits.length * DIGIT_STEP - 1;

  return (
    <svg
      aria-hidden
      viewBox={`0 0 ${columns} ${ROWS}`}
      className="w-auto h-24 overflow-visible fill-primary md:h-32 dark:fill-ribbon-end"
    >
      {getPixels(digits).map(({ x, y }) => {
        const landed = LOOSE_PIXELS.find(pixel => pixel.x === x && pixel.y === y)?.landed;

        return (
          <rect
            key={`${x}-${y}`}
            x={landed?.x ?? x}
            y={landed?.y ?? y}
            width={PIXEL_SIZE}
            height={PIXEL_SIZE}
            opacity={landed ? 0.55 : undefined}
            className="arrive-[assemble] origin-center transform-fill [--duration:1.1s]"
            style={
              {
                '--x': `${((x * 13 + y * 29) % 31) - 15}px`,
                '--y': `${((x * 31 + y * 17) % 23) - 11}px`,
                '--delay': `${((x * 7 + y * 11) % 17) * 25}ms`
              } as React.CSSProperties
            }
          />
        );
      })}
    </svg>
  );
}

function getPixels(digits: readonly Digit[]) {
  return digits.flatMap((digit, index) =>
    DIGITS[digit].flatMap((row, y) =>
      [...row].flatMap((pixel, x) => (pixel === '#' ? [{ x: index * DIGIT_STEP + x, y }] : []))
    )
  );
}

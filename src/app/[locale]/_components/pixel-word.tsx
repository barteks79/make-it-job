// Also drawn on the picture in opengraph-image.tsx
export const PIXEL_ROWS = 12;
const STROKE = 3;
const T_START = 5;
const T_WIDTH = 11;
export const PIXEL_COLUMNS = T_START + T_WIDTH;
export const PIXEL_SIZE = 0.84;

// "IT" built from squares, as tall and bold as the capital letters next to it
export function PixelWord() {
  return (
    <span className="whitespace-nowrap">
      <span className="sr-only">IT</span>
      <svg
        aria-hidden
        viewBox={`0 0 ${PIXEL_COLUMNS} ${PIXEL_ROWS}`}
        className="inline-block w-auto h-[1cap] ml-[0.04em] overflow-visible align-baseline fill-primary dark:fill-ribbon-end"
      >
        {getPixels().map(({ x, y }) => (
          <rect
            key={`${x}-${y}`}
            x={x}
            y={y}
            width={PIXEL_SIZE}
            height={PIXEL_SIZE}
            className="arrive-[assemble] origin-center transform-fill [--duration:1.1s]"
            style={
              {
                '--x': `${((x * 13 + y * 29) % 31) - 12}px`,
                '--y': `${((x * 31 + y * 17) % 23) - 11}px`,
                '--delay': `${((x * 7 + y * 11) % 17) * 30 + 350}ms`
              } as React.CSSProperties
            }
          />
        ))}
      </svg>
    </span>
  );
}

export function getPixels() {
  const stemStart = T_START + (T_WIDTH - STROKE) / 2;

  return Array.from({ length: PIXEL_ROWS * PIXEL_COLUMNS }, (_, index) => ({
    x: index % PIXEL_COLUMNS,
    y: Math.floor(index / PIXEL_COLUMNS)
  })).filter(({ x, y }) => {
    const isLetterI = x < STROKE;
    const isTopOfT = x >= T_START && y < STROKE;
    const isStemOfT = x >= stemStart && x < stemStart + STROKE;

    return isLetterI || isTopOfT || isStemOfT;
  });
}

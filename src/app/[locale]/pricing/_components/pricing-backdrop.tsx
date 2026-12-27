const RIBBON_LINES = 28;
const RIBBON_START = -90;
const RIBBON_END = 1530;
const RIBBON_STEP = 90;

// Decoration only: a soft glow and a twisted ribbon of thin lines. The ribbon
// arches over the headline, so it never crosses the text, and sinks when the page is scrolled
export function PricingBackdrop() {
  return (
    <div
      aria-hidden
      className="absolute inset-x-0 top-0 -z-10 h-190 overflow-clip pointer-events-none mask-[linear-gradient(black_40%,transparent)]"
    >
      <div className="absolute -top-60 left-[15%] w-3/5 h-96 rounded-full bg-primary opacity-15 blur-[7rem] dark:opacity-40" />
      <div className="absolute -top-40 -right-20 w-2/5 h-96 rounded-full bg-cyan-400 opacity-20 blur-[7rem] dark:opacity-20" />

      <svg
        viewBox="0 0 1440 704"
        preserveAspectRatio="xMidYMin slice"
        fill="none"
        className="absolute inset-x-0 top-14 w-full h-176 origin-top scene-[drift] [--phase:exit]"
      >
        <defs>
          <linearGradient id="pricing-ribbon" gradientUnits="userSpaceOnUse" x1="0" x2="1440">
            <stop stopColor="var(--color-primary)" stopOpacity="0.4" />
            <stop offset="0.45" stopColor="var(--color-primary)" />
            <stop offset="0.8" stopColor="var(--color-cyan-400)" />
            <stop offset="1" stopColor="var(--color-cyan-400)" stopOpacity="0.5" />
          </linearGradient>
        </defs>

        <g
          stroke="url(#pricing-ribbon)"
          className="opacity-70 dark:opacity-80"
        >
          {Array.from({ length: RIBBON_LINES }, (_, index) => (
            <path key={index} d={getRibbonLine(index / (RIBBON_LINES - 1))} />
          ))}
        </g>
      </svg>
    </div>
  );
}

// `position` goes from one edge of the ribbon (0) to the other (1). Every line is a wave
// slightly behind the previous one, so the ribbon twists without squeezing into a point.
// The lines also differ in height, otherwise the edges of the ribbon would be straight
function getRibbonY(x: number, position: number) {
  // 0 above the headline, grows to about 1 where the ribbon falls on its sides
  const fall = Math.max(0, Math.abs(x - 750) - 330) / 470;
  const center = 64 + 10 * Math.sin(x / 190) + 580 * fall ** 2.1;
  const height = (44 + 75 * fall) * (0.55 + 0.45 * position);

  return center + height * Math.cos(x / 145 + position * 2.6);
}

// Joins points of the wave with curves that keep its slope
function getRibbonLine(position: number) {
  const getSlope = (x: number) => getRibbonY(x + 0.5, position) - getRibbonY(x - 0.5, position);
  const third = RIBBON_STEP / 3;
  let path = `M${RIBBON_START} ${getRibbonY(RIBBON_START, position).toFixed(1)}`;

  for (let x = RIBBON_START; x < RIBBON_END; x += RIBBON_STEP) {
    const end = x + RIBBON_STEP;
    const startControl = getRibbonY(x, position) + getSlope(x) * third;
    const endControl = getRibbonY(end, position) - getSlope(end) * third;

    path += `C${x + third} ${startControl.toFixed(1)} ${end - third} ${endControl.toFixed(1)} ${end} ${getRibbonY(end, position).toFixed(1)}`;
  }

  return path;
}

const RIBBON_LINES = 32;

// Decoration only: a soft glow and a twisted ribbon of thin lines. The ribbon runs above
// the plans and falls on both sides of them, so it never crosses the text
export function PricingBackdrop() {
  return (
    <div
      aria-hidden
      className="absolute inset-x-0 top-0 -z-10 h-176 overflow-hidden pointer-events-none mask-[linear-gradient(black_40%,transparent)]"
    >
      <div className="absolute -top-60 left-[15%] w-3/5 h-96 rounded-full bg-primary opacity-15 blur-[7rem] dark:opacity-40" />
      <div className="absolute -top-40 -right-20 w-2/5 h-96 rounded-full bg-cyan-400 opacity-20 blur-[7rem] dark:opacity-20" />

      <svg
        viewBox="0 0 1440 704"
        preserveAspectRatio="xMidYMin slice"
        fill="none"
        className="absolute inset-0 size-full opacity-70 dark:opacity-80"
      >
        <defs>
          <linearGradient id="pricing-ribbon" gradientUnits="userSpaceOnUse" x1="0" x2="1440">
            <stop stopColor="var(--color-primary)" stopOpacity="0.4" />
            <stop offset="0.45" stopColor="var(--color-primary)" />
            <stop offset="0.8" stopColor="var(--color-cyan-400)" />
            <stop offset="1" stopColor="var(--color-cyan-400)" stopOpacity="0.5" />
          </linearGradient>
        </defs>

        <g stroke="url(#pricing-ribbon)">
          {Array.from({ length: RIBBON_LINES }, (_, index) => (
            <path key={index} d={getRibbonLine(index / (RIBBON_LINES - 1))} />
          ))}
        </g>
      </svg>
    </div>
  );
}

// `position` goes from one edge of the ribbon (0) to the other (1). A negative width swaps
// the edges, which makes the ribbon look twisted
function getRibbonLine(position: number) {
  const y = (center: number, width: number) => Math.round(center + (position - 0.5) * width);

  return [
    `M -80 ${y(640, 240)}`,
    `C 100 ${y(520, 260)}, 160 ${y(60, 120)}, 420 ${y(60, 80)}`,
    `C 580 ${y(60, 56)}, 620 ${y(64, -100)}, 780 ${y(62, -90)}`,
    `C 940 ${y(60, -80)}, 1060 ${y(40, 90)}, 1180 ${y(70, 110)}`,
    `C 1340 ${y(110, 137)}, 1400 ${y(360, 260)}, 1540 ${y(660, 240)}`
  ].join(' ');
}

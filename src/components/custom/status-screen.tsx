import { PixelCode } from './pixel-code';
import { SignalRibbon } from './signal-ribbon';

import { funnelDisplay } from '@/config/fonts';

type StatusScreenProps = React.PropsWithChildren<{
  digits: React.ComponentProps<typeof PixelCode>['digits'];
  title: string;
  text: string;
}>;

// Fills the free space with a message about a missing or broken page. Children are its buttons
export function StatusScreen({ digits, title, text, children }: StatusScreenProps) {
  return (
    <section
      className={`relative isolate flex flex-col flex-1 justify-center items-center gap-6 px-4 py-20 overflow-clip text-center ${funnelDisplay.variable}`}
    >
      {/* The signal breaks off around the text */}
      <div className="absolute inset-0 -z-10 mask-[radial-gradient(ellipse_22rem_20rem,transparent_70%,black_130%)] md:mask-[radial-gradient(ellipse_28rem_18rem,transparent_75%,black_125%)]">
        <SignalRibbon shape="closing" className="absolute inset-0" />
      </div>

      <PixelCode digits={digits} />

      <div className="arrive flex flex-col items-center gap-3 [--delay:350ms]">
        <h1 className="font-display text-3xl font-medium tracking-[-0.03em] text-balance md:text-4xl">
          {title}
        </h1>
        <p className="max-w-sm text-muted-foreground text-pretty">{text}</p>
      </div>

      <div className="arrive flex flex-wrap justify-center gap-3 [--delay:450ms]">{children}</div>
    </section>
  );
}
